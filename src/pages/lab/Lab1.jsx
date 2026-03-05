import { useState, useRef } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { TextureLoader } from "three";

function CuboConTexturas() {
  const [indiceTextura, setIndiceTextura] = useState(0);

  const texturas = useLoader(TextureLoader, [
    "/textures/lab1_tex1.jpg",
    "/textures/lab1_tex2.jpg",
  ]);

  const meshRef = useRef();

  const handleClick = (e) => {
    e.stopPropagation();
    setIndiceTextura((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <mesh
      ref={meshRef}
      onClick={handleClick}
      castShadow
    >
      <boxGeometry args={[2.5, 2.5, 2.5]} />

      <meshStandardMaterial map={texturas[indiceTextura]} />
    </mesh>
  );
}

export default function Lab1() {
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
        Clic sobre el cubo para cambiar la textura &nbsp;·&nbsp; Arrastra para orbitar
      </p>

      <Canvas shadows camera={{ position: [0, 2, 6], fov: 55 }}>

        <ambientLight intensity={0.45} />

        <directionalLight
          position={[5, 10, 5]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        <CuboConTexturas />

        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.6, 0]}
          receiveShadow
        >
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        <OrbitControls />
      </Canvas>
    </div>
  );
}