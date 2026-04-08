import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const InteractiveScene = () => {
  const { mouse } = useThree();
  const groupRef = useRef();

  useFrame(() => {
    // Parallax effect: map mouse movement to position
    const targetX = mouse.x * 2.5;
    const targetY = mouse.y * 2.5;
    
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    
    // Subtle rotation based on mouse
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouse.x * 0.2, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouse.y * 0.2, 0.05);
  });

  return (
    <group ref={groupRef}>
      {/* Dynamic Starfield reacting to mouse */}
      <Stars 
        radius={100} 
        depth={50} 
        count={7000} 
        factor={6} 
        saturation={0.5} 
        fade 
        speed={1.5} 
      />
    </group>
  );
};

/**
 * EtherealBackground - A 3D animated starfield background with mouse parallax.
 */
const EtherealBackground = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60 bg-black">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.2} />
        <InteractiveScene />
      </Canvas>
    </div>
  );
};

export default EtherealBackground;
