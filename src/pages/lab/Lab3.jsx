import { useState, useRef, useCallback, useEffect } from "react";
import { Canvas, useLoader, useFrame } from "@react-three/fiber";
import { OrbitControls, Billboard, Text } from "@react-three/drei";
import { TextureLoader } from "three";
import * as THREE from "three";


const FRECUENCIAS = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

function reproducirNota(frecuencia) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = "sine";
  osc.frequency.value = frecuencia;
  gain.gain.setValueAtTime(0.35, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.9);
}

// Nota visual flotante 
const SIMBOLOS = ["♩", "♪", "♫", "♬"];

function NotaFlotante({ posicionInicial, simbolo, color }) {
  const ref = useRef();
  const tiempoRef = useRef(0);

  useFrame((_, delta) => {
    if (!ref.current) return;
    tiempoRef.current += delta;
    const t = tiempoRef.current;

    ref.current.position.y = posicionInicial[1] + t * 1.6;

    const opacidad = Math.max(0, 1 - (t - 0.4) / 1.0);
    if (ref.current.material) {
      ref.current.material.opacity = opacidad;
    }
  });

  return (
    <Billboard ref={ref} position={posicionInicial}>
      <Text
        fontSize={0.45}
        color={color}
        anchorX="center"
        anchorY="middle"
        material-transparent
        material-opacity={1}
      >
        {simbolo}
      </Text>
    </Billboard>
  );
}

// Esfera principal con las tres texturas 
function EsferaTexturas({ alHacerClic }) {
  const meshRef = useRef();

  const [mapaTex, alphaTex, emissiveTex] = useLoader(TextureLoader, [
    "/textures/lab3_map.jpg",
    "/textures/lab3_alpha.jpg",
    "/textures/lab3_emissive.jpg",
  ]);

  // Rotación lenta continua para apreciar las texturas
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <mesh
      ref={meshRef}
      onClick={(e) => { e.stopPropagation(); alHacerClic(e.point); }}
      castShadow
    >
      <sphereGeometry args={[1.6, 64, 64]} />
      <meshStandardMaterial
        map={mapaTex}               
        alphaMap={alphaTex}        
        transparent={true}
        emissiveMap={emissiveTex}  
        emissive={new THREE.Color(1.0, 0.5, 0.1)}
        emissiveIntensity={1.0}
        side={THREE.DoubleSide}     
      />
    </mesh>
  );
}

// Escena principal 
let contadorId = 0;
const VIDA_NOTA_MS = 1600;

export default function Lab3() {
  const [notas, setNotas] = useState([]);

  const generarNotas = useCallback((punto) => {
    const cantidad = 6;
    const nuevasNotas = Array.from({ length: cantidad }, (_, i) => {
      const freq = FRECUENCIAS[Math.floor(Math.random() * FRECUENCIAS.length)];
      setTimeout(() => reproducirNota(freq), i * 100);

      return {
        id: ++contadorId,
        posicion: [
          punto.x + (Math.random() - 0.5) * 2.5,
          punto.y + Math.random() * 0.5,
          punto.z + (Math.random() - 0.5) * 2.5,
        ],
        simbolo: SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)],
        color: `hsl(${Math.floor(Math.random() * 360)}, 100%, 70%)`,
      };
    });

    setNotas((prev) => [...prev, ...nuevasNotas]);

    setTimeout(() => {
      const ids = new Set(nuevasNotas.map((n) => n.id));
      setNotas((prev) => prev.filter((n) => !ids.has(n.id)));
    }, VIDA_NOTA_MS);
  }, []);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 56px)" }}>
      <p
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#fff",
          fontSize: 13,
          zIndex: 10,
          pointerEvents: "none",
          textShadow: "0 1px 4px #000",
        }}
      >
        Clic sobre la esfera para generar notas musicales ♫
      </p>

      <Canvas shadows camera={{ position: [0, 1, 5], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
        <pointLight position={[-4, 4, -4]} intensity={25} color="#aa44ff" />
        <EsferaTexturas alHacerClic={generarNotas} />

        {notas.map((n) => (
          <NotaFlotante
            key={n.id}
            posicionInicial={n.posicion}
            simbolo={n.simbolo}
            color={n.color}
          />
        ))}

        <OrbitControls />
      </Canvas>
    </div>
  );
}