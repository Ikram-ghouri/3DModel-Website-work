// import "./App.css";
// import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
// import { Suspense, useRef, useState, useEffect } from "react";
// import {
//   OrbitControls,
//   GizmoHelper,
//   GizmoViewport,
//   useHelper,
//   useTexture,
// } from "@react-three/drei";
// import { useControls } from "leva";
// import {
//   SpotLightHelper,
//   DirectionalLightHelper,
//   CameraHelper,
//   // Color,
//   Audio,
//   AudioListener,
//   AudioLoader,
//   CubeTextureLoader,
// } from "three";
// import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

// function Sphere({ position = [0, 1, 0], color = "orange", onClick }) {
//   return (
//     <mesh position={position} onClick={onClick}>
//       <sphereGeometry />
//       <meshStandardMaterial color={color} />
//     </mesh>
//   );
// }

// function AudioSphere() {
//   const audioHandler = useAudio();
//   return (
//     <Sphere position={[0, 1, -2]} color="yellow" onClick={audioHandler} />
//   );
// }

// function LightWithHelper() {
//   const light = useRef();
//   const { angle, penumbra } = useControls({
//     angle: { value: 0.5, min: 0, max: 1, step: 0.01 },
//     penumbra: { value: 0.5, min: 0, max: 1, step: 0.01 },
//   });

//   useHelper(light, SpotLightHelper, "teal");

//   return (
//     <spotLight
//       ref={light}
//       angle={angle}
//       penumbra={penumbra}
//       intensity={2}
//       position={[2, 5, 1]}
//       castShadow
//     />
//   );
// }

// function DLightWithHelper() {
//   const light = useRef();
//   const shadow = useRef();
  
//   useHelper(light, DirectionalLightHelper, "crimson");
//   useHelper(shadow, CameraHelper);

//   return (
//     <directionalLight ref={light} position={[-5, 8, 1]} castShadow>
//       <orthographicCamera attach="shadow-camera" ref={shadow} args={[-2, 3, 8, -5]} />
//     </directionalLight>
//   );
// }

// // ------------------
// // ANIMATED BOX
// // ------------------
// function AnimatedBox() {
//   const boxRef = useRef();
//   const texture = useTexture('/texture.jpg');
//   const { color, speed } = useControls({
//     color: "#00bfff",
//     speed: { value: 0.005, min: 0, max: 0.2, step: 0.001 },
//   });
//   const [wireframe, setWireframe] = useState(false);

//   const handleClick = () => {
//     setWireframe(!wireframe);
//     if (boxRef.current) boxRef.current.material.wireframe = !wireframe;
//   };

//   useFrame(() => {
//     if (boxRef.current) {
//       boxRef.current.rotation.x += speed;
//       boxRef.current.rotation.y += speed;
//       boxRef.current.rotation.z += speed;
//     }
//   });

//   return (
//     <mesh ref={boxRef} position={[5, 5, 8]} castShadow onClick={handleClick}>
//       <boxGeometry args={[2, 2, 2]} />
//       <meshStandardMaterial map={texture} color={color} wireframe={wireframe} />
//     </mesh>
//   );
// }

// function Box({ position = [0, 5, -4], color = "lime" }) {
//   return (
//     <mesh position={position}>
//       <boxGeometry />
//       <meshStandardMaterial color={color} />
//     </mesh>
//   );
// }

// function UpdateSceneBackground() {
//   const { scene } = useThree();
  
//   const { background } = useLoader(CubeTextureLoader, [[
//     '/texture.jpg',
//     '/texture2.jpg',
//     '/texture3.jpg',
//     '/texture4.jpg',
//     '/texture5.jpg',
//     '/texture6.jpg',
//   ]]);
//   scene.background = background;
//   return null;
// }

// function Model() {
//   const modelRef = useRef();
//   const { camera } = useThree();
//   const [gltf, setGltf] = useState(null);
//   const [error, setError] = useState(null);
  

//   useEffect(() => {
//     const loader = new GLTFLoader();
//     loader.load(
//       "/Kitchen.glb",
//       (loadedGltf) => {
//         // Traverse the scene to fix any NaN values in geometry positions
//         loadedGltf.scene.traverse((child) => {
//           if (child.isMesh && child.geometry && child.geometry.attributes.position) {
//             const positions = child.geometry.attributes.position.array;
//             let hasNaN = false;
//             for (let i = 0; i < positions.length; i++) {
//               if (isNaN(positions[i])) {
//                 positions[i] = 0;
//                 hasNaN = true;
//               }
//             }

//             if (hasNaN) {
//               child.geometry.attributes.position.needsUpdate = true;
//               // console.warn("Fixed NaN values in geometry positions for mesh:", child.name);
//             }
//             child.geometry.computeBoundingSphere();
//           }

//         });
//         setGltf(loadedGltf);
//       },
//       undefined,
//       (err) => {
//         console.error("GLTF loading error:", err);
//         setError(err);
//       }
//     );
//   }, []);

//   // useFrame(() => {
//   //   if (modelRef.current) {
//       // modelRef.current.rotation.x += 0.01;
//       // modelRef.current.rotation.y += 0.005;
//       // modelRef.current.rotation.z += 0.005;      
//   //   }
//   // });

//   if (error || !gltf) return null;

//   return (
//     <group ref={modelRef} position={[0, 0, 0]} rotation={[1.58, 0, 0]}>
//       {/* Offset the model upward or forward to compensate for its pivot */}
//       <primitive object={gltf.scene} position={[0, 0, 0]} scale={1} />
//     </group>
//   );
// }
// function useAudio() {
//   const { camera } = useThree();
//   const [sound, setSound] = useState(null);
//   const [isPlaying, setIsPlaying] = useState(false);

//   // Use useLoader for AudioLoader
//   const buffer = useLoader(AudioLoader, '/upbeat-music.mp3');

//   // useEffect(() => {
//   //   if (buffer && camera) {
//   //     const listener = new AudioListener();
//   //     camera.add(listener);
//   //     const audio = new Audio(listener);
//   //     audio.setBuffer(buffer);
//   //     audio.setLoop(false);
//   //     audio.setVolume(0.5);
//   //     setSound(audio);

//   //     return () => {
//   //       camera.remove(listener);
//   //     };
//   //   }
//   // }, [buffer, camera]);

//   const handleClick = () => {
//     console.log('Audio click triggered', sound, isPlaying);
//     if (sound) {
//       if (isPlaying) {
//         console.log('Stopping audio');
//         sound.stop(); // Stop completely
//         setIsPlaying(false);
//       } else {
//         console.log('Playing audio');
//         try {
//           sound.play();
//           setIsPlaying(true);

//           // Stop after 10 seconds
//           setTimeout(() => {
//             console.log('Auto-stopping audio after 10 seconds');
//             sound.stop();
//             setIsPlaying(false);
//           }, 10000);
//         } catch (error) {
//           console.error('Audio play failed:', error);
//         }
//       }
//     } else {
//       console.log('Sound not loaded yet');
//     }
//   };

//   return handleClick;
// }
// function App() {
//   return (
//     <div id="canvas-container" style={{ width: "100vw", height: "100vh" }}>
//       <Canvas  >
//         {/* <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
//           <GizmoViewport />
//         </GizmoHelper> */}
//           {/* <CameraHelper /> */}
//         <gridHelper args={[20, 20, 0xff22aa, 0x55ccff]} />
//         {/* <axesHelper args={[10]} /> */}
//         <OrbitControls target={[-5, 2, -2]} />
//         {/* <AnimatedBox /> */}
//         <DLightWithHelper  />

//           <UpdateSceneBackground />

//         <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
//           <planeGeometry args={[20, 20]} />
//           <meshStandardMaterial color="#f3f3f3" />
          
//          <Model />

//         </mesh>
//         {/* <Suspense fallback={null}>
//           <Sphere position={[0, 3, 2]} color="orange"  />
//           <AudioSphere />
//           <Box position={[0, 2, -4]} color="lime" />

//           <UpdateSceneBackground />
//         </Suspense> */}
//       </Canvas>
//     </div>
//   );
// }

// export default App;

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useHelper } from "@react-three/drei";
import { useRef } from "react";
import { DirectionalLightHelper, CameraHelper, SpotLightHelper } from "three";
import { useControls } from "leva";
import Room from "./components/Room.jsx";

function LightWithHelper() {
  const light = useRef();
  const { angle, penumbra, intensity, distance } = useControls("SpotLight", {
    angle: { value: 0.4, min: 0, max: 1, step: 0.01 },
    penumbra: { value: 0.3, min: 0, max: 1, step: 0.01 },
    intensity: { value: 10, min: 0, max: 10, step: 0.1 },
    distance: { value: 10, min: 1, max: 50, step: 1 },
  });

  useHelper(light, SpotLightHelper);

  return (
    <spotLight
      ref={light}
      color="white"
      angle={angle}
      penumbra={penumbra}
      intensity={intensity}
      distance={distance}
      position={[6, 4, 2]}
      target-position={[0, 2, 0]}
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
    />
  );
}

function DLightWithHelper() {
  const light = useRef();
  const shadow = useRef();
  useHelper(light, DirectionalLightHelper, "crimson");
  useHelper(shadow, CameraHelper);

  return (
    <directionalLight ref={light} position={[-5, 8, 1]} castShadow>
      <orthographicCamera
        attach="shadow-camera"
        ref={shadow}
        args={[-2, 3, 8, -5]}
      />
    </directionalLight>
  );
}

export default function App() {
  return (
    <div id="canvas-container" style={{ width: "100vw", height: "100vh" }}>
      <Canvas
        shadows
        camera={{
          position: [0, 2, 0.5], // camera inside room
          fov: 75,
          near: 0.2,
          far: 1000,
        }}
      >
        <ambientLight intensity={0.4} />
        <DLightWithHelper />
        <LightWithHelper />
        <Room />
        <OrbitControls />
      </Canvas>
    </div>
  );
}


      {/* === Custom Camera Sliders === */}
      {/* <div
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          background: "rgba(20, 20, 20, 0.8)",
          padding: "15px",
          borderRadius: "10px",
          color: "white",
          fontFamily: "sans-serif",
          width: "200px",
          zIndex: 1000,
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        <h3 style={{ fontSize: "14px", marginBottom: "8px" }}>
          Camera Controls
        </h3>

        <label style={{ fontSize: "12px" }}>Move X Axis</label>
        <input
          type="range"
          min="-2"
          max="2"
          step="0.05"
          value={camX}
          onChange={(e) => setCamX(parseFloat(e.target.value))}
          style={{
            width: "100%",
            accentColor: "#f0a500",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        />

        <label style={{ fontSize: "12px" }}>Move Y Axis</label>
        <input
          type="range"
          min="1"
          max="3"
          step="0.05"
          value={camY}
          onChange={(e) => setCamY(parseFloat(e.target.value))}
          style={{
            width: "100%",
            accentColor: "#f0a500",
            cursor: "pointer",
          }}
        />
      </div> */}
