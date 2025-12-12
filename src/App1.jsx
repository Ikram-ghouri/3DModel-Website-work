import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import { useState } from "react";
import Room from "./components/Room.jsx";
import * as THREE from "three";
import "./App.css";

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
   NIGHT LIGHT
-----------------------*/
function NightLight() {
  return (
    <>
      <ambientLight intensity={0.10} color="#1a1a2e" />
      <pointLight position={[0, 2.5, 0]} intensity={5} color="#ffe4b5" distance={8} />
      <pointLight position={[-2, 2, -2]} intensity={2} color="#ffd700" distance={5} />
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
   CAMERA PRESETS
-----------------------*/
const camPresets = [
  {
    pos: { x: -1.322, y: 1.677, z: 1.60440 },
    target: { x: -7.264, y: -0.2, z: -4.940 },
    fov: 70
  },
  {
    pos: { x: -2.177, y: 1.297, z: 1.5190 },
    target: { x: -2.578, y: 1.6, z: -15.257 },
    fov: 68,
  },
  {
    pos: { x: -0.855, y: 2.209, z: -0.18082 },
    target: { x: -9.203, y: -3.131, z: 1.944 },
    fov:67,
  },
];

/* ----------------------
   CAMERA MOVER
-----------------------*/

function CameraMover({ preset }) {
  const { camera, controls } = useThree();

  // Yeh vectors har frame me reuse honge
  const targetPos = new THREE.Vector3();
  const targetLook = new THREE.Vector3();

  useFrame(() => {
    const { pos, target, fov } = camPresets[preset];

    // Target vector set karna
    targetPos.set(pos.x, pos.y, pos.z);
    targetLook.set(target.x, target.y, target.z);

    // --- CAMERA POSITION SMOOTH LERP ---
    camera.position.lerp(targetPos, 0.10); // smooth speed adjust kar sakte ho

    // --- CAMERA LOOK DIRECTION SMOOTH ---
    controls.target.lerp(targetLook, 0.05);
    controls.update();

    // --- CAMERA FOV SMOOTH ---
    camera.fov = THREE.MathUtils.lerp(camera.fov, fov, 0.05);
    camera.updateProjectionMatrix();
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

  // Configuration States
  const [cameraView, setCameraView] = useState("topDown");
  const [sinkType, setSinkType] = useState("DBDW6625");
  const [sinkColor, setSinkColor] = useState("Stainless Steel");
  const [counterTopColor, setCounterTopColor] = useState("White Marble");
  const [cabinetColor, setCabinetColor] = useState("Dark Gray");

  // Scene Options States
  const [showWindow, setShowWindow] = useState(false);
  const [lighting, setLighting] = useState("day");

  return (
    <div className="configurator-container">
      {/* Header */}
      <header className="configurator-header">
        <div className="header-content">
          <div className="header-logo">
            <svg width="24" height="24" fill="none" viewBox="0 0 48 48">
              <path
                d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <h1 className="header-title">3D Kitchen Configurator</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="configurator-main">
        {/* 3D Viewport - 600x600 Square */}
        <div className="viewport-container">
          <div className="canvas-wrapper">
            <Canvas
              shadows
              camera={{
                position: [
                  camPresets[0].pos.x,
                  camPresets[0].pos.y,
                  camPresets[0].pos.z,
                ],//x: -1.322, y: 1.677, z: 1.60440
                fov: 60,
                near: 0.2,
                far: 1000,
              }}
            >
              <CameraTracker onUpdate={setCamInfo} />
              {lockCam && <CameraMover preset={camPreset} />}
              {lighting === "day" ? (
                <>
                  <RealSunlight />
                  <RoomFillLight />
                </>
              ) : (
                <NightLight />
              )}
              <Room />
              <OrbitControls
                enablePan={false}
                enableZoom={false}
                enableRotate={false}
                makeDefault
                enableDamping={true}
                dampingFactor={0.15}
              />
            </Canvas>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="configurator-sidebar">
          <div className="sidebar-content">
            {/* Configuration Section */}
            <div>
              <p className="section-title">Configuration</p>
              <p className="section-subtitle">Customize your kitchen design.</p>

              {/* Camera View Toggle */}
              <div className="toggle-container">
                <label className="form-label">Camera View</label>
                
                <div className="toggle-group">
                  <button
                    className={`toggle-btn ${cameraView === "position1" ? "active" : ""}`}
                    onClick={() => {
                      setCameraView("position1");
                      setCamPreset(0);
                    }}
                  >
                    Camera1
                  </button>
                  <button
                    className={`toggle-btn ${cameraView === "position2" ? "active" : ""}`}
                    onClick={() => {
                      setCameraView("position2");
                      setCamPreset(1);
                    }}
                  >
                      Camera2
                  </button>
                  <button
                    className={`toggle-btn ${cameraView === "position3" ? "active" : ""}`}
                    onClick={() => {
                      setCameraView("position3");
                      setCamPreset(2);
                    }}
                  >
                    Camera3
                  </button>
                </div>
              </div>

              {/* Sink Type */}
              <div className="form-group">
                <label className="form-label">Sink Type</label>
                <select
                  className="form-select"
                  value={sinkType}
                  onChange={(e) => setSinkType(e.target.value)}
                >
                  <optgroup label="DOUBLE BASIN DRAINBOARD SINK">
                    <option value="DBDW6625">DBDW6625</option>
                  </optgroup>
                  <optgroup label="SINGLE BASIN DRAINBOARD SINK">
                    <option value="SBDW5424">SBDW5424</option>
                    <option value="SBW4224-L">SBW4224-L</option>
                    <option value="SBDW4220">SBDW4220</option>
                  </optgroup>
                  <optgroup label="DOUBLE BASIN SINK">
                    <option value="DBR5124">DBR5124</option>
                    <option value="DBA5124">DBA5124</option>
                  </optgroup>
                </select>
              </div>

              {/* Sink Color */}
              <div className="form-group">
                <label className="form-label">Sink Color</label>
                <select
                  className="form-select"
                  value={sinkColor}
                  onChange={(e) => setSinkColor(e.target.value)}
                >
                  <option>Stainless Steel</option>
                  <option>Black Matte</option>
                  <option>White</option>
                </select>
              </div>

              {/* Counter Top Color */}
              <div className="form-group">
                <label className="form-label">Counter Top Color</label>
                <select
                  className="form-select"
                  value={counterTopColor}
                  onChange={(e) => setCounterTopColor(e.target.value)}
                >
                  <option>White Marble</option>
                  <option>Black Granite</option>
                  <option>Beige Quartz</option>
                </select>
              </div>

              {/* Cabinet Color */}
              <div className="form-group">
                <label className="form-label">Cabinet Color</label>
                <select
                  className="form-select"
                  value={cabinetColor}
                  onChange={(e) => setCabinetColor(e.target.value)}
                >
                  <option>White</option>
                  <option>Light Gray</option>
                  <option>Dark Gray</option>
                  <option>Blue</option>
                  <option>Yellow</option>
                  <option>Green</option>
                </select>
              </div>
            </div>

            <hr className="section-divider" />

            {/* Scene Options Section */}
            <div>
              <p className="section-title">Scene Options</p>
              <p className="section-subtitle">Adjust visibility and lighting.</p>

              {/* Show Window Toggle */}
              <div className="toggle-container">
                <label className="form-label">Show Window</label>
                <button
                  className={`switch-btn ${showWindow ? "active" : ""}`}
                  onClick={() => setShowWindow(!showWindow)}
                  role="switch"
                  aria-checked={showWindow}
                >
                  <span className="switch-knob" />
                </button>
              </div>

              {/* Lighting Toggle */}
              <div className="toggle-container">
                <label className="form-label">Lighting</label>
                <div className="toggle-group">
                  <button
                    className={`toggle-btn2 ${lighting === "day" ? "active" : ""}`}
                    onClick={() => setLighting("day")}
                  >
                    ☀️ Day
                  </button>
                  <button
                    className={`toggle-btn2 ${lighting === "night" ? "active" : ""}`}
                    onClick={() => setLighting("night")}
                  >
                    🌙 Night
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}