import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemProps {
  count?: number;
  intensity?: number;
}

const ParticleSystem = ({ count = 2000, intensity = 1 }: ParticleSystemProps) => {
  const meshRef = useRef<THREE.Points>(null);
  const velocityRef = useRef<Float32Array>();

  // Generate particles
  const [positions, colors, velocities] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    const accentColors = [
      new THREE.Color(0x20E3B2), // Teal
      new THREE.Color(0x19D3F3), // Cyan  
      new THREE.Color(0x2A7CFF), // Blue
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Position particles in a cube
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 20;
      positions[i3 + 2] = (Math.random() - 0.5) * 10;

      // Random color from accent palette
      const color = accentColors[Math.floor(Math.random() * accentColors.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      // Subtle drift velocities
      velocities[i3] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.01;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.005;
    }

    velocityRef.current = velocities;
    return [positions, colors, velocities];
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current || !velocityRef.current) return;

    const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
    const velocities = velocityRef.current;

    // Update particle positions
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Wrap around boundaries
      if (positions[i3] > 10) positions[i3] = -10;
      if (positions[i3] < -10) positions[i3] = 10;
      if (positions[i3 + 1] > 10) positions[i3 + 1] = -10;
      if (positions[i3 + 1] < -10) positions[i3 + 1] = 10;
      if (positions[i3 + 2] > 5) positions[i3 + 2] = -5;
      if (positions[i3 + 2] < -5) positions[i3 + 2] = 5;
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={2}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.6 * intensity}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

interface ParticleFieldProps {
  className?: string;
  count?: number;
  intensity?: number;
}

export const ParticleField = ({ 
  className = "", 
  count = 2000, 
  intensity = 1 
}: ParticleFieldProps) => {
  // Check for reduced motion and low-power devices
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLowPower = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (prefersReducedMotion || isLowPower) {
    return (
      <div 
        className={`${className} bg-gradient-to-br from-accent-teal/5 via-accent-cyan/5 to-accent-blue/5`}
      />
    );
  }

  return (
    <div className={`${className} overflow-hidden pointer-events-none`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
        gl={{ 
          alpha: true, 
          antialias: false,
          powerPreference: "low-power"
        }}
        dpr={Math.min(window.devicePixelRatio, 1.5)}
      >
        <ParticleSystem count={count} intensity={intensity} />
      </Canvas>
    </div>
  );
};