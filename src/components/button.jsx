// components/Button3D.jsx
import { useState } from "react";
import { useFrame } from "@react-three/fiber";

export default function Button3D(props) {
  const [position, setPosition] = useState([0, 0, 0]); // initial position
  const [moving, setMoving] = useState(false);

  // On click, toggle movement
  const handleClick = () => {
    setMoving(true);
  };

  // Animate movement along X-axis when moving
  useFrame(() => {
    if (moving) {
      setPosition(([x, y, z]) => {
        const newX = x + 0.02; // move speed
        if (newX > 3) {
          setMoving(false); // stop after certain distance
          return [3, y, z];
        }
        return [newX, y, z];
      });
    }
  });

  return (
    <mesh
      {...props}
      position={position}
      onClick={handleClick}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.3, 0.1, 0.3]} />
      <meshStandardMaterial color={moving ? "orange" : "hotpink"} />
    </mesh>
  );
}
