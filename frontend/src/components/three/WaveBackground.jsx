import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const WaveBackground = ({ color = '#8B6150', wireframe = false }) => {
  const meshRef = useRef();
  
  // Custom geometry configuration
  const width = 20;
  const height = 10;
  const segmentsX = 40;
  const segmentsY = 40;

  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(width, height, segmentsX, segmentsY);
  }, [width, height, segmentsX, segmentsY]);
  
  // Get initial position data to animate from
  const initialPositions = useMemo(() => {
    const positions = geometry.attributes.position.array;
    const initPos = new Float32Array(positions.length);
    for (let i = 0; i < positions.length; i++) {
        initPos[i] = positions[i];
    }
    return initPos;
  }, [geometry]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const positions = meshRef.current.geometry.attributes.position.array;
    
    // Manipulate z position based on sine waves
    for (let i = 0; i < positions.length; i += 3) {
      const x = initialPositions[i];
      const y = initialPositions[i + 1];
      
      // Complex wave math
      const waveX1 = 0.5 * Math.sin(x * 0.5 + time * 0.7);
      const waveX2 = 0.25 * Math.sin(x * 1.5 + time * 1.5);
      const waveY1 = 0.5 * Math.sin(y * 0.5 + time * 0.8);
      
      positions[i + 2] = waveX1 + waveX2 + waveY1;
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} position={[0, -2, -5]} rotation={[-Math.PI / 2.5, 0, 0]} geometry={geometry}>
      <meshStandardMaterial 
        color={color} 
        wireframe={wireframe}
        side={THREE.DoubleSide}
        transparent
        opacity={0.8}
        metalness={0.2}
        roughness={0.8}
      />
    </mesh>
  );
};

export default WaveBackground;
