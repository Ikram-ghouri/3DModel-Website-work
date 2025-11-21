// Room.jsx
import { useGLTF } from "@react-three/drei";
import { useEffect, useState } from "react";
import * as THREE from "three";

export default function Room({ setFocus }) {
  const { scene } = useGLTF("/Kitchen/Kitchen-and bathroom-sink.glb");

  const [hoveredName, setHoveredName] = useState(null);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        // enable pointer interactions for meshes
        child.onPointerOver = () => setHoveredName(child.name);
        child.onPointerOut = () => setHoveredName(null);

        child.onClick = () => {
          console.log("Clicked:", child.name);

          // Focus camera on this mesh
          const pos = child.getWorldPosition(new THREE.Vector3());
          setFocus([pos.x, pos.y + 0.5, pos.z + 1.2]);   // camera moves slightly above & in front
        };
      }
    });
  }, [scene]);

  // Apply highlight effect
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material.emissive = hoveredName === child.name 
          ? new THREE.Color("orange"): new THREE.Color("black");
      }
    });
  }, [hoveredName]);

  return <primitive object={scene} position={[0, 0, 0]} />;
}
