import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";

const HDR_PATH = "/hdri/lab5_entorno.hdr";

function ObjetosDemostracion() {
  const grupoRef = useRef();

  useFrame(({ clock }) => {
    if (grupoRef.current) {
      grupoRef.current.rotation.y = clock.getElapsedTime() * 0.12;
    }
  });

  const esferas = [
    [-3.5,  1.0, 0.05, "#cccccc", "metálica"],
    [-1.2,  0.8, 0.25, "#b8860b", "oro"],
    [ 1.2,  0.5, 0.50, "#4488cc", "semi-pulida"],
    [ 3.5,  0.0, 0.90, "#cc4444", "dieléctrica"],
  ];

  return (
    <group ref={grupoRef}>
      {esferas.map(([x, metal, rough, color], i) => (
        <mesh key={i} position={[x, 0, 0]} castShadow>
          <sphereGeometry args={[0.9, 64, 64]} />
          <meshStandardMaterial
            color={color}
            metalness={metal}
            roughness={rough}
          />
        </mesh>
      ))}
      <mesh position={[0, 0, -3.5]} rotation={[Math.PI / 5, 0, 0]} castShadow>
        <torusGeometry args={[1.2, 0.38, 64, 128]} />
        <meshStandardMaterial color="#e8d5b7" metalness={0.95} roughness={0.08} />
      </mesh>
    </group>
  );
}

// Escena principal
export default function Lab5() {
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
        HDRI — iluminación de imagen de 360° con alto rango dinámico · Arrastra para orbitar
      </p>

      <Canvas
        shadows

        gl={{ toneMapping: 4, toneMappingExposure: 1.0 }}
        camera={{ position: [0, 1.5, 9], fov: 50 }}
      >
        <Environment files={HDR_PATH} background />

        <ObjetosDemostracion />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#888" metalness={0.1} roughness={0.6} />
        </mesh>

        <OrbitControls minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
      </Canvas>
    </div>
  );
}