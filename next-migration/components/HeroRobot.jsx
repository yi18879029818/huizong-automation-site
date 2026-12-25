"use client";

import { useEffect, useRef, useState } from "react";
import { homeRobotAssets } from "@/lib/home-robot-assets";
import { Localized, useSiteLocale } from "./localized-client";

const controls = {
  en: ["Pause camera", "Replay camera move"],
  de: ["Kamera anhalten", "Kamerafahrt wiederholen"],
  es: ["Pausar cámara", "Repetir movimiento de cámara"],
  fr: ["Mettre en pause", "Rejouer le mouvement de caméra"]
};

const tourText = {
  en: ["Scroll to explore", "Overview", "Robotic arm", "Mobile base", "Full view", "The arm lifts parts from the tray and positions them at the machine.", "The drive wheels and chassis carry the arm and its work tray between stations.", "One robot combines transport and handling, moving parts between machines and workstations.", "View product", "Skip tour"],
  de: ["Zum Erkunden scrollen", "Übersicht", "Roboterarm", "Fahrwerk", "Gesamtansicht", "Der Arm hebt Teile vom Werkstückträger und positioniert sie an der Maschine.", "Das Fahrwerk transportiert den Arm und den Werkstückträger von Station zu Station.", "Der Roboter kombiniert Transport und Handhabung zwischen Maschinen und Arbeitsstationen.", "Zum Produkt", "Tour überspringen"],
  es: ["Desplázate para explorar", "Vista general", "Brazo robótico", "Base móvil", "Vista completa", "El brazo recoge las piezas de la bandeja y las coloca en la máquina.", "El chasis y las ruedas motrices transportan el brazo y la bandeja entre estaciones.", "El robot combina transporte y manipulación para mover piezas entre máquinas y estaciones de trabajo.", "Ver producto", "Saltar recorrido"],
  fr: ["Faites défiler pour explorer le robot", "Aperçu", "Bras robotisé", "Base mobile", "Vue complète", "Le bras saisit les pièces sur le plateau et les met en position sur la machine.", "Les roues motrices et le châssis transportent le bras et son plateau entre les postes.", "Le robot associe transport et manutention pour déplacer les pièces entre les machines et les postes de travail.", "Voir le produit", "Passer la visite"]
};

const shots = [
  { at: 0, angle: 39, tilt: 77, height: 0.776, fov: 30 },
  { at: 0.32, angle: 18, tilt: 80, height: 1.182, fov: 17 },
  { at: 0.68, angle: 62, tilt: 81, height: 0.264, fov: 18 },
  { at: 1, angle: 26, tilt: 75, height: 0.776, fov: 30 }
];

function poseAt(progress) {
  const index = shots.findIndex(shot => shot.at >= progress);
  const end = shots[index];
  const start = shots[index - 1] || end;
  const t = index ? (progress - start.at) / (end.at - start.at) : 0;
  const smooth = t * t * (3 - 2 * t);
  const mix = key => start[key] + (end[key] - start[key]) * smooth;
  return {
    angle: mix("angle"), tilt: mix("tilt"), height: mix("height"),
    fov: mix("fov") + (index === 2 ? Math.sin(Math.PI * t) ** 2 * 13 : 0),
    step: t >= 0.5 ? index : Math.max(0, index - 1)
  };
}

const finalOrbit = "39deg 77deg 102%";
const initialExposure = 1.12;
const finalExposure = 1.31;

export default function HeroRobot({ poster, alt, name }) {
  const viewerRef = useRef(null);
  const cameraRef = useRef(null);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);
  const { locale } = useSiteLocale();
  const labels = controls[locale] || controls.en;
  const tour = tourText[locale] || tourText.en;
  const action = labels[playing ? 0 : 1];
  const loadLabels = {
    en: ["Explore 3D model", "Loading 3D model…"],
    fr: ["Explorer le modèle 3D", "Chargement du modèle 3D…"],
    de: ["3D-Modell erkunden", "3D-Modell wird geladen…"],
    es: ["Explorar modelo 3D", "Cargando modelo 3D…"]
  }[locale] || ["Explore 3D model", "Loading 3D model…"];

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1101px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!desktop.matches || navigator.connection?.saveData) return;
    let timeout;
    let idle;
    function schedule() {
      if (window.requestIdleCallback) {
        idle = window.requestIdleCallback(() => setRequested(true), { timeout: 2000 });
      } else {
        timeout = window.setTimeout(() => setRequested(true), 400);
      }
    }
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!requested || !viewer) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    let started = false;

    const runway = viewer.closest(".studio-runway");
    const studio = runway.querySelector(".home-studio");
    const desktop = window.matchMedia("(min-width: 1101px) and (min-height: 580px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scrollFrame;
    let distance = 0;
    let origin = 0;
    let lastProgress = 0;
    let entry = null;

    function scrub() {
      if (!distance) return;
      const progress = Math.min(1, Math.max(0, (window.scrollY - origin) / distance));
      if (progress === lastProgress) return;
      if (lastProgress === 0 && progress > 0) {
        const orbit = viewer.getCameraOrbit();
        entry = { angle: orbit.theta * 180 / Math.PI, tilt: orbit.phi * 180 / Math.PI, exposure: viewer.exposure };
      }
      lastProgress = progress;
      stop();
      const pose = poseAt(progress);
      const blend = Math.max(0, 1 - progress / shots[1].at) ** 2;
      if (entry && blend) {
        pose.angle += (entry.angle - shots[0].angle) * blend;
        pose.tilt += (entry.tilt - shots[0].tilt) * blend;
      }
      viewer.exposure = finalExposure + ((entry?.exposure ?? finalExposure) - finalExposure) * blend;
      viewer.cameraOrbit = pose.angle + "deg " + pose.tilt + "deg 102%";
      viewer.cameraTarget = "0m " + pose.height + "m 0m";
      viewer.fieldOfView = pose.fov + "deg";
      if (runway.dataset.shot !== String(pose.step)) {
        runway.dataset.shot = String(pose.step);
        setStep(pose.step);
      }
    }

    function onScroll() {
      if (!distance && started && desktop.matches && window.scrollY < 2) layout();
      if (!distance || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = null;
        scrub();
      });
    }

    function layout() {
      const top = runway.getBoundingClientRect().top;
      if (!started || !desktop.matches || (!distance && top < -10)) {
        if (distance) {
          distance = 0;
          lastProgress = 0;
          delete runway.dataset.tour;
          delete runway.dataset.shot;
          setStep(0);
          viewer.cameraOrbit = finalOrbit;
          viewer.cameraTarget = "auto auto auto";
          viewer.fieldOfView = "30deg";
          viewer.exposure = finalExposure;
        }
        return;
      }
      runway.dataset.tour = "on";
      origin = window.scrollY + top - parseFloat(getComputedStyle(studio).top);
      distance = runway.offsetHeight - studio.offsetHeight;
      scrub();
    }

    function jump(index) {
      if (!distance) return;
      window.scrollTo({ top: origin + shots[index].at * distance, behavior: "smooth" });
    }

    function stop() {
      cancelAnimationFrame(frame);
      setPlaying(false);
    }

    function play() {
      cancelAnimationFrame(frame);
      viewer.cameraTarget = "auto auto auto";
      viewer.fieldOfView = "30deg";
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
      layout();
      if (!motion.matches && !lastProgress) play();
    }

    function fallback() {
      stop();
      setReady(false);
      started = false;
      layout();
      setRequested(false);
    }

    function onPreferenceChange() {
      if (motion.matches && started) {
        stop();
        viewer.exposure = finalExposure;
        viewer.cameraOrbit = finalOrbit;
        viewer.jumpCameraToGoal();
      }
    }

    cameraRef.current = { play, stop, jump };
    desktop.addEventListener("change", layout);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    viewer.addEventListener("load", show);
    viewer.addEventListener("error", fallback);
    viewer.addEventListener("pointerdown", stop);
    viewer.addEventListener("keydown", stop);
    motion.addEventListener("change", onPreferenceChange);
    if (viewer.loaded) show();
    if (!customElements.get("model-viewer") && !document.querySelector("script[data-model-viewer-script]")) {
      window.ModelViewerElement = window.ModelViewerElement || {};
      window.ModelViewerElement.dracoDecoderLocation = homeRobotAssets.draco;
      const script = document.createElement("script");
      script.type = "module";
      script.src = homeRobotAssets.moduleSrc;
      script.dataset.modelViewerScript = "true";
      script.onload = () => { script.dataset.loaded = "true"; };
      script.onerror = () => { script.remove(); fallback(); };
      document.head.appendChild(script);
    }

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
      desktop.removeEventListener("change", layout);
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      viewer.removeEventListener("load", show);
      viewer.removeEventListener("error", fallback);
      viewer.removeEventListener("pointerdown", stop);
      viewer.removeEventListener("keydown", stop);
      motion.removeEventListener("change", onPreferenceChange);
    };
  }, [requested]);

  return (
    <Localized>
      <figure className="studio-robot" data-ready={ready} data-playing={playing}>
        <div className="studio-stage">
          <div className="studio-orbit" aria-hidden="true" />
          <img className="studio-poster" alt={ready ? "" : alt} src={poster} fetchPriority="high" />
          {requested && <model-viewer
            ref={viewerRef}
            alt="Interactive composite mobile robot 3D model"
            camera-controls=""
            min-field-of-view="10deg"
            disable-tap=""
            disable-zoom=""
            touch-action="pan-y"
            camera-orbit={finalOrbit}
            min-camera-orbit="auto 50deg auto"
            max-camera-orbit="auto 89deg auto"
            interaction-prompt="none"
            environment-image={homeRobotAssets.hdr}
            exposure={finalExposure}
            shadow-intensity="1.2"
            shadow-softness="0.82"
            src={homeRobotAssets.model}
          />}
        </div>
        <figcaption>
          <a className="studio-product" href="/products/composite-mobile-robot">{name} ↗</a>
          {!ready && <button className="studio-load" type="button" disabled={requested} onClick={() => setRequested(true)}>{loadLabels[requested ? 1 : 0]}</button>}
          {ready && <>
            <span className="studio-drag">
              <svg width="24" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M9 15C4.6 14.4 2 12.6 2 10c0-3.1 5-5.5 11-5.5S24 7 24 10c0 2.6-3.4 4.8-9 5.4M18 12l-3.6 3.5 4 2.4"/>
              </svg>
              Drag to rotate
            </span>
            <button className="studio-replay" type="button" title={action} aria-label={action}
              onClick={() => playing ? cameraRef.current.stop() : cameraRef.current.play()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {playing ? <path d="M8 5v14M16 5v14" strokeWidth="3" /> : <path d="M4 4v6h6M4.5 10a8 8 0 1 1 .6 6"/>}
              </svg>
            </button>
          </>}
        </figcaption>
      </figure>
      <div className="studio-detail" data-motion-static="">
        <span className="hsa-ui-kicker">{name}</span>
        <h2>{step === 3 ? name : tour[step + 1]}</h2>
        <p>{step > 0 && tour[step + 4]}</p>
        <a href="/products/composite-mobile-robot">{tour[8]} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="studio-tour-nav" data-motion-static="">
        <div className="studio-tour-label">
          <span>{tour[0]} ↓</span>
          <a href="#warehouse-solutions">{tour[9]}</a>
        </div>
        <div className="studio-tour-stops">
          {shots.map((shot, index) => (
            <button key={shot.at} type="button" aria-current={step === index ? "step" : undefined}
              onClick={() => cameraRef.current?.jump(index)}>{tour[index + 1]}</button>
          ))}
        </div>
      </div>
    </Localized>
  );
}
