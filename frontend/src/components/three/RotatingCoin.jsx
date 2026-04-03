import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder } from '@react-three/drei';

const RotatingCoin = ({ position = [0, 0, 0], scale = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y += 0.02; // Spin on Y axis
    meshRef.current.position.y = position[1] + Math.sin(time * 2) * 0.1; // Bobbing effect
    
    // add small tilt
    meshRef.current.rotation.x = Math.sin(time) * 0.1;
    meshRef.current.rotation.z = Math.cos(time) * 0.1;
  });

  return (
    <group position={position} scale={scale}>
      <Cylinder ref={meshRef} args={[1, 1, 0.1, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial 
          color="#C9A84C"
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={2}
        />
      </Cylinder>
    </group>
  );
};

export default RotatingCoin;
