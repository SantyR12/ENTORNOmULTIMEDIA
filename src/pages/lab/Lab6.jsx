import { useState, useRef, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
const MODEL_PATH = "/models/lab6_living_room.glb";
const VIDEO_PATH  = "/video/lab6_tv.mp4";
const AUDIO_PATH  = "/audio/lab6_ambiente.mp3";

const INSPECTOR_MODE = false;

const TV_SCREEN_MESH = "Cube011_Cube025-Mesh_1";  
const AUDIO_MESH     = "Cube012_Cube027";       

function useVideoTexture(url) {
  const video = useMemo(() => {
    const v = document.createElement("video");
    v.src = url;
    v.crossOrigin = "anonymous";
    v.loop = true;
    v.muted = true;
    v.playsInline = true;
    v.play().catch(() => {});
    return v;
  }, [url]);

  const texture = useMemo(() => {
    const t = new THREE.VideoTexture(video);
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [video]);

  useEffect(() => () => { video.pause(); video.src = ""; }, [video]);

  return texture;
}

function ModeloInspector({ onHover }) {
  const { scene } = useGLTF(MODEL_PATH);

  useEffect(() => {
    console.log("── Mallas del modelo ──");
    scene.traverse((obj) => {
      if (obj.isMesh) console.log("Malla:", obj.name);
    });
  }, [scene]);

  return (
    <primitive
      object={scene}
      scale={1}
      onPointerMove={(e) => {
        e.stopPropagation();
        onHover(e.object.name);
      }}
      onPointerOut={() => onHover("")}
    />
  );
}

function LivingRoom({ onAudioToggle }) {
  const { scene } = useGLTF(MODEL_PATH);
  const videoTextura = useVideoTexture(VIDEO_PATH);

  useEffect(() => {
    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow    = true;
      obj.receiveShadow = true;

      if (obj.name === TV_SCREEN_MESH) {
        obj.material = new THREE.MeshBasicMaterial({ map: videoTextura });
        console.log("✅ Textura de video aplicada a:", obj.name);
      }
    });
  }, [scene, videoTextura]);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    if (e.object.name === AUDIO_MESH) onAudioToggle();
  };

  const handlePointerOver = (e) => {
    if (e.object.name === AUDIO_MESH) document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => { document.body.style.cursor = "auto"; };

  return (
    <primitive
      object={scene}
      scale={1}
      onPointerDown={handlePointerDown}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    />
  );
}

// Controlador de audio 
function ControladorAudio({ reproduciendo }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(AUDIO_PATH);
      audioRef.current.loop = true;
    }
    if (reproduciendo) {
      audioRef.current.play().catch(() => {
        console.warn("Audio bloqueado por el navegador, requiere interacción del usuario.");
      });
    } else {
      audioRef.current.pause();
    }
  }, [reproduciendo]);

  useEffect(() => () => {
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
  }, []);

  return null;
}

// Escena principal
export default function Lab6() {
  const [audioActivo, setAudioActivo]   = useState(false);
  const [meshHover, setMeshHover]       = useState("");

  const toggleAudio = () => setAudioActivo((v) => !v);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 56px)" }}>

      <div style={{
        position: "absolute", top: 70, left: 0, right: 0,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        color: "#fff", fontSize: 13, zIndex: 10, pointerEvents: "none",
        textShadow: "0 1px 4px #000", lineHeight: 1.8,
      }}>
        {INSPECTOR_MODE ? (
          <>
            <span style={{
              background: "#ff6b35", color: "#fff", padding: "4px 16px",
              borderRadius: 6, fontWeight: "bold", fontSize: 12,
            }}>
              🔍 MODO INSPECTOR — pasa el mouse sobre el modelo
            </span>
            <span style={{
              background: "rgba(0,0,0,0.7)", padding: "4px 14px", borderRadius: 6,
              minWidth: 300, textAlign: "center",
            }}>
              {meshHover
                ? <>Malla detectada: <strong style={{ color: "#4ef" }}>{meshHover}</strong></>
                : "Mueve el mouse sobre cualquier parte del modelo..."}
            </span>

            <span style={{ fontSize: 11, color: "#aaa" }}>
              Cuando encuentres el TV y el objeto de audio → escribe sus nombres en
              TV_SCREEN_MESH y AUDIO_MESH → pon INSPECTOR_MODE = false
            </span>
          </>
        ) : (
          <>
            <span>📺 El televisor reproduce video automáticamente</span>
            <span>
              🔊 Haz clic en{" "}
              <strong style={{ color: audioActivo ? "#4ef" : "#aaa" }}>
                [{AUDIO_MESH}]
              </strong>{" "}
              para {audioActivo ? "detener ⏹" : "reproducir ▶"} el audio
            </span>
          </>
        )}
      </div>

      {!INSPECTOR_MODE && <ControladorAudio reproduciendo={audioActivo} />}

      <Canvas shadows camera={{ position: [0, 3, 9], fov: 55 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.0} castShadow />
        <pointLight position={[-3, 4, -2]} intensity={20} color="#ffeecc" />

        {INSPECTOR_MODE
          ? <ModeloInspector onHover={setMeshHover} />
          : <LivingRoom onAudioToggle={toggleAudio} />
        }

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        <OrbitControls target={[0, 1, 0]} maxPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  );
}