import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import createDecoder from "../../public/assets/draco/1.5.6/draco_decoder.js";

const originalHash = "61f0f42fd4c5bfae7797f72ac02a17ffd7a4958fb890152c976593330bd3bfed";

async function readPositions(data, attributeId) {
  const draco = await createDecoder({});
  const decoder = new draco.Decoder();
  const mesh = new draco.Mesh();
  const input = new draco.DecoderBuffer();
  let ptr;
  try {
    input.Init(new Int8Array(data), data.length);
    const result = decoder.DecodeBufferToMesh(input, mesh);
    if (!result.ok()) throw new Error(result.error_msg());
    const position = decoder.GetAttributeByUniqueId(mesh, attributeId);
    const length = mesh.num_points() * 3;
    ptr = draco._malloc(length * 4);
    if (!decoder.GetAttributeDataArrayForAllPoints(mesh, position, draco.DT_FLOAT32, length * 4, ptr)) {
      throw new Error("Cannot read chassis positions");
    }
    return new Float32Array(draco.HEAPF32.buffer, ptr, length).slice();
  } finally {
    if (ptr) draco._free(ptr);
    draco.destroy(input);
    draco.destroy(mesh);
    draco.destroy(decoder);
  }
}

function chassisColors(positions) {
  const colors = Buffer.alloc(positions.length / 3 * 4, 255);
  for (let i = 0; i < positions.length / 3; i++) {
    const height = positions[3 * i + 1];
    const underCabinet = Math.max(0, Math.min(1, (height - 164) / 65));
    const bumper = height < 47.85;
    const shade = bumper ? 8 : Math.round(224 - 166 * underCabinet);
    colors.fill(shade, i * 4, i * 4 + 3);
  }
  return colors;
}

export async function prepareHomeRobot(publicDir) {
  const modelPath = path.join(publicDir, "模型2", "复合机器人8.glb");
  const source = fs.readFileSync(modelPath);
  if (createHash("sha256").update(source).digest("hex") !== originalHash) {
    console.warn("New robot revision detected. Skipping model-specific chassis shading.");
    return;
  }

  const jsonEnd = 20 + source.readUInt32LE(12);
  const gltf = JSON.parse(source.toString("utf8", 20, jsonEnd));
  const binary = source.subarray(jsonEnd + 8);
  const chassis = gltf.meshes[3].primitives[0];
  const compression = chassis.extensions.KHR_draco_mesh_compression;
  const view = gltf.bufferViews[compression.bufferView];
  const data = binary.subarray(view.byteOffset, view.byteOffset + view.byteLength);
  const positions = await readPositions(data, compression.attributes.POSITION);
  const colors = chassisColors(positions);
  for (const index of Object.values(chassis.attributes)) {
    gltf.accessors[index].count = positions.length / 3;
  }
  const colorView = gltf.bufferViews.push({
    buffer: 0, byteOffset: binary.length, byteLength: colors.length, target: 34962
  }) - 1;
  chassis.attributes.COLOR_0 = gltf.accessors.push({
    bufferView: colorView, componentType: 5121, type: "VEC4", normalized: true, count: positions.length / 3
  }) - 1;
  const finish = gltf.materials[chassis.material];
  delete finish.occlusionTexture;
  finish.pbrMetallicRoughness.roughnessFactor = 0.46;
  const jointCaps = gltf.materials[gltf.meshes[12].primitives[0].material];
  delete jointCaps.occlusionTexture;
  jointCaps.pbrMetallicRoughness.roughnessFactor = 0.4;
  gltf.buffers[0].byteLength = binary.length + colors.length;

  const json = Buffer.from(JSON.stringify(gltf));
  const padding = Buffer.alloc((4 - json.length % 4) % 4, 32);
  const header = Buffer.from(source.subarray(0, 20));
  const binaryHeader = Buffer.from(source.subarray(jsonEnd, jsonEnd + 8));
  header.writeUInt32LE(json.length + padding.length, 12);
  header.writeUInt32LE(28 + json.length + padding.length + binary.length + colors.length, 8);
  binaryHeader.writeUInt32LE(binary.length + colors.length, 0);
  fs.writeFileSync(modelPath, Buffer.concat([header, json, padding, binaryHeader, binary, colors]));
}
