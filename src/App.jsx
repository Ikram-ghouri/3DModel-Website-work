import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import { useState } from "react";
import Room from "./components/Room.jsx";
import * as THREE from "three";

/* ----------------------
   SUN LIGHT
-----------------------*/
function RealSunlight() {
  return (
    <>
      <Sky
        distance={450000}
        sunPosition={[5, 15, -10]}
        inclination={0.49}
        azimuth={0.25}
        turbidity={10}
        rayleigh={3}
      />

      <directionalLight
        color={"#ffffff"}
        intensity={2.5}
        position={[5, 15, -10]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={80}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0003}
        shadow-radius={5}
      />
    </>
  );
}

/* ----------------------
   FILL LIGHT
-----------------------*/
function RoomFillLight() {
  return (
    <pointLight
      position={[0, 2, 0]}
      intensity={10}
      distance={10}
      color={"#fff2cc"}
    />
  );
}

/* ----------------------
   CAMERA DEBUG TRACKER
-----------------------*/
function CameraTracker({ onUpdate }) {
  const { camera } = useThree();

  useFrame(() => {
    const pos = camera.position.clone();
    const dir = camera.getWorldDirection(new THREE.Vector3());

    // target = pos + direction * 10
    const target = pos.clone().add(dir.multiplyScalar(10));

    onUpdate({
      position: { x: pos.x, y: pos.y, z: pos.z },
      direction: { x: dir.x, y: dir.y, z: dir.z },
      target: { x: target.x, y: target.y, z: target.z },
    });
  });

  return null;
}

/* ----------------------
   YOUR EXACT CAMERA POSITIONS + TARGETS
-----------------------*/
const camPresets = [
  {
    pos: { x: -1.422, y: 1.657, z: 1.61940 },
    target: { x: -7.264, y: -0.6, z: -4.440 },
    // fov: 60,
  },
  {
    pos: { x: -2.227, y: 1.277, z: 1.56190 },
    target: { x: -2.068, y: 0.1, z: -8.257 },
    // fov: 60,
  },
  {
    pos: { x: -0.855, y: 2.189, z: -0.07082 },
    target: { x: -9.203, y: -2.931, z: 1.944 },
  },
];

/* ----------------------
   CAMERA MOVER
-----------------------*/
function CameraMover({ preset }) {
  const { camera } = useThree();

  useFrame(() => {
    const { pos, target } = camPresets[preset];

    // Smooth position
    camera.position.lerp(
      new THREE.Vector3(pos.x, pos.y, pos.z),
      0.08
    );

    // Smooth look
    const lookTarget = new THREE.Vector3(target.x, target.y, target.z);
    camera.lookAt(lookTarget);
  });

  return null;
}

/* -------------------------------------------------
                APP COMPONENT
--------------------------------------------------*/
export default function App() {
  const [camInfo, setCamInfo] = useState(null);
  const [camPreset, setCamPreset] = useState(0);
  const [lockCam, setLockCam] = useState(true);
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#111",
      }}
    >
      {/* Debug UI */}
      {camInfo && (
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            background: "rgba(0,0,0,0.7)",
            padding: "10px",
            fontFamily: "monospace",
            color: "white",
            borderRadius: "6px",
            whiteSpace: "pre",
            zIndex: 9999,
          }}
        >
{`Camera Position:
x: ${camInfo.position.x.toFixed(3)}
y: ${camInfo.position.y.toFixed(3)}
z: ${camInfo.position.z.toFixed(5)}

Camera Look Direction:
x: ${camInfo.direction.x.toFixed(3)}
y: ${camInfo.direction.y.toFixed(3)}
z: ${camInfo.direction.z.toFixed(3)}

Camera Target :
x: ${camInfo.target.x.toFixed(3)}
y: ${camInfo.target.y.toFixed(3)}
z: ${camInfo.target.z.toFixed(3)}
`}
        </div>
      )}

      {/* Camera Preset Slider */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          background: "rgba(20,20,20,0.8)",
          padding: "15px",
          borderRadius: "10px",
          color: "white",
          fontFamily: "sans-serif",
          width: "220px",
          zIndex: 1000,
        }}
      >
        <h3 style={{ fontSize: "14px", marginBottom: "8px" }}>Camera Presets</h3>

        <input
          type="range"
          min="0"
          max="2"
          step="1"
          value={camPreset}
          onChange={(e) => setCamPreset(parseInt(e.target.value))}
          style={{
            width: "100%",
            accentColor: "#f0a500",
            cursor: "pointer",
          }}
        />

        <div style={{ marginTop: "10px", fontSize: "13px" }}>
          {["Position 1", "Position 2", "Position 3"][camPreset]}
        </div>
      </div>
      

      {/* Square Canvas */}
      <div
        style={{
          width: "60vmin",
          height: "60vmin",
          background: "#000",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <Canvas
          camera={{
            position: [
              camPresets[0].pos.x,
              camPresets[0].pos.y,
              camPresets[0].pos.z,
            ]
          }}
        >
          <CameraTracker onUpdate={setCamInfo} />
          {lockCam && <CameraMover preset={camPreset} />}
          <RealSunlight />
          <RoomFillLight />
          <Room />

          {/* OrbitControls fully locked */}
          <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              enableDamping={true}
              dampingFactor={0.15}
            />
        </Canvas>
      </div>
    </div>
  );
}
