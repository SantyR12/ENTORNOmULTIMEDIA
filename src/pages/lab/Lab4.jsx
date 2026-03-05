import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";

const PALETA_A = ["#e74c3c", "#e67e22", "#f1c40f", "#2ecc71", "#3498db", "#9b59b6"];
const PALETA_B = ["#1abc9c", "#16a085", "#2980b9", "#8e44ad", "#c0392b", "#d35400"];

function colorAleatorio(paleta) {
  return paleta[Math.floor(Math.random() * paleta.length)];
}

// ── Grupo A — Rotación orbital
function GrupoA({ posicion }) {
  const grupoRef = useRef();
  const [color, setColor] = useState("#e74c3c");

  useFrame(({ clock }) => {
    if (grupoRef.current) {
      grupoRef.current.rotation.y = clock.getElapsedTime() * 0.9;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setColor(colorAleatorio(PALETA_A));
  };

  const posiciones = [
    [0, 0, 2],
    [-1.73, 0, -1],
    [1.73, 0, -1],
  ];

  return (
    <group ref={grupoRef} position={posicion} onClick={handleClick}>
      {posiciones.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}

// ── Grupo B — Rebote vertical
function EsferaRebote({ offsetFase, color }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y =
        Math.sin(clock.getElapsedTime() * 1.6 + offsetFase) * 0.9;
    }
  });

  return (
    <mesh ref={ref} castShadow>
      <sphereGeometry args={[0.55, 32, 32]} />
      <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
    </mesh>
  );
}

function GrupoB({ posicion }) {
  const [color, setColor] = useState("#1abc9c");

  const handleClick = (e) => {
    e.stopPropagation();
    setColor(colorAleatorio(PALETA_B));
  };

  return (
    <group position={posicion} onClick={handleClick}>
      {[-1.6, 0, 1.6].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <EsferaRebote offsetFase={(i * Math.PI * 2) / 3} color={color} />
        </group>
      ))}
    </group>
  );
}

// Escena principal 
export default function Lab4() {
  return (
    <div style={{ width: "100%", height: "calc(100vh - 56px)" }}>

      <div
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 40,
          color: "#fff",
          fontSize: 13,
          zIndex: 10,
          pointerEvents: "none",
          textShadow: "0 1px 4px #000",
        }}
      >
        <span>🔴 Grupo A — Rotación orbital · clic cambia color</span>
        <span>🟢 Grupo B — Rebote vertical · clic cambia color</span>
      </div>

      <Canvas shadows camera={{ position: [0, 4, 11], fov: 55 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[6, 10, 6]} intensity={1.6} castShadow />

        <GrupoA posicion={[-4.5, 0, 0]} />

        <GrupoB posicion={[4.5, 0, 0]} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        <OrbitControls />
      </Canvas>
    </div>
  );
}