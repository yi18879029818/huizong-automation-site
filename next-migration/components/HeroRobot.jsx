"use client";

import { useEffect, useRef, useState } from "react";
import { Localized, useSiteLocale } from "./localized-client";

const controls = {
  en: ["Pause camera", "Replay camera move"],
  de: ["Kamera anhalten", "Kamerafahrt wiederholen"],
  es: ["Pausar cámara", "Repetir movimiento de cámara"],
  fr: ["Mettre en pause", "Rejouer le mouvement de caméra"]
};

const finalOrbit = "39deg 77deg 102%";
const initialExposure = 1.12;
const finalExposure = 1.31;

export default function HeroRobot({ poster, alt, name }) {
  const viewerRef = useRef(null);
  const cameraRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const { locale } = useSiteLocale();
  const labels = controls[locale] || controls.en;
  const action = labels[playing ? 0 : 1];

  useEffect(() => {
    const viewer = viewerRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    let started = false;

    function stop() {
      cancelAnimationFrame(frame);
      setPlaying(false);
    }

    function play() {
      cancelAnimationFrame(frame);
      const start = performance.now();
      setPlaying(true);
      function move(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 6200));
        const ease = t * t * (3 - 2 * t);
        const light = Math.min(1, t * 2.7);
        viewer.exposure = initialExposure + (finalExposure - initialExposure) * light * light * (3 - 2 * light);
        viewer.cameraOrbit = (67 - ease * 28) + "deg " + (81 - ease * 4) + "deg " + (108 - ease * 6) + "%";
        if (t < 1) frame = requestAnimationFrame(move);
        else stop();
      }
      move(start);
      viewer.jumpCameraToGoal();
    }

    function show() {
      if (started) return;
      started = true;
      setReady(true);
      if (!motion.matches) play();
    }

    function fallback() {
      stop();
      setReady(false);
      started = false;
    }

    function onPreferenceChange() {
      if (motion.matches && started) {
        stop();
        viewer.exposure = finalExposure;
        viewer.cameraOrbit = finalOrbit;
        viewer.jumpCameraToGoal();
      }
    }

    cameraRef.current = { play, stop };
    viewer.addEventListener("load", show);
    viewer.addEventListener("error", fallback);
    viewer.addEventListener("pointerdown", stop);
    viewer.addEventListener("keydown", stop);
    motion.addEventListener("change", onPreferenceChange);
    if (viewer.loaded) show();
    if (!customElements.get("model-viewer") && !document.querySelector("script[data-model-viewer-script]")) {
      window.ModelViewerElement = window.ModelViewerElement || {};
      window.ModelViewerElement.dracoDecoderLocation = "/assets/draco/1.5.6/";
      const script = document.createElement("script");
      script.type = "module";
      script.src = "/assets/vendor-model-viewer.min.js";
      script.dataset.modelViewerScript = "true";
      script.onload = () => { script.dataset.loaded = "true"; };
      script.onerror = () => script.remove();
      document.head.appendChild(script);
    }

    return () => {
      cancelAnimationFrame(frame);
      viewer.removeEventListener("load", show);
      viewer.removeEventListener("error", fallback);
      viewer.removeEventListener("pointerdown", stop);
      viewer.removeEventListener("keydown", stop);
      motion.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <Localized>
      <figure className="studio-robot" data-ready={ready} data-playing={playing}>
        <div className="studio-stage">
          <div className="studio-orbit" aria-hidden="true" />
          <img className="studio-poster" alt={ready ? "" : alt} src={poster} fetchPriority="high" />
          <model-viewer
            ref={viewerRef}
            alt="Interactive composite mobile robot 3D model"
            camera-controls=""
            disable-tap=""
            disable-zoom=""
            touch-action="pan-y"
            camera-orbit={finalOrbit}
            min-camera-orbit="auto 50deg auto"
            max-camera-orbit="auto 89deg auto"
            interaction-prompt="none"
            environment-image="/assets/cmr-studio-fill.hdr"
            exposure={finalExposure}
            shadow-intensity="1.2"
            shadow-softness="0.82"
            src="/%E6%A8%A1%E5%9E%8B2/%E5%A4%8D%E5%90%88%E6%9C%BA%E5%99%A8%E4%BA%BA8.glb?v=20261216b"
          />
        </div>
        <figcaption>
          <span>{name}</span>
          {ready && <>
            <span className="studio-drag">
              <svg width="24" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M9 15C4.6 14.4 2 12.6 2 10c0-3.1 5-5.5 11-5.5S24 7 24 10c0 2.6-3.4 4.8-9 5.4M18 12l-3.6 3.5 4 2.4"/>
              </svg>
              Drag to rotate
            </span>
            <button type="button" title={action} aria-label={action}
              onClick={() => playing ? cameraRef.current.stop() : cameraRef.current.play()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {playing ? <path d="M8 5v14M16 5v14" strokeWidth="3" /> : <path d="M4 4v6h6M4.5 10a8 8 0 1 1 .6 6"/>}
              </svg>
            </button>
          </>}
        </figcaption>
      </figure>
    </Localized>
  );
}
