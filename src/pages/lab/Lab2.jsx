import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

const MODEL_PATH = "/models/lab2_modelo.glb";
const TARGET_MESH = "NormalCar2_Cube002-Mesh";

function Modelo({ onMeshClick }) {
  const { scene } = useGLTF(MODEL_PATH);

  useEffect(() => {
    scene.traverse((obj) => { if (obj.isMesh) console.log("Malla:", obj.name); });

    scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [scene]);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    if (e.object.name === TARGET_MESH) {
      onMeshClick();
    }
  };

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
      onPointerDown={handlePointerDown}
    />
  );
}

export default function Lab2() {
  const [luzActiva, setLuzActiva] = useState(false);
  const toggleLuz = () => setLuzActiva((v) => !v);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 56px)" }}>
      <div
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
          lineHeight: 1.8,
        }}
      >
        Haz clic en la malla &nbsp;
        <strong style={{ color: luzActiva ? "#ffe066" : "#aaa" }}>
           <strong style={{ color: luzActiva ? "#ffe066" : "#aaa" }}>
            [Carrocería del carro]
           </strong>
        </strong>
        &nbsp; para {luzActiva ? "apagar" : "encender"} la segunda luz
      </div>

      <Canvas shadows camera={{ position: [0, 3, 7], fov: 55 }}>
        <ambientLight intensity={0.15} color="#6688cc" />

        {luzActiva && (
          <pointLight
            position={[0, 6, 0]}
            intensity={80}
            color="#ffe066"
            castShadow
          />
        )}

        <directionalLight position={[5, 8, 5]} intensity={0.5} castShadow />

        <Modelo onMeshClick={toggleLuz} />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#111122" />
        </mesh>

        <OrbitControls />
      </Canvas>
    </div>
  );
}