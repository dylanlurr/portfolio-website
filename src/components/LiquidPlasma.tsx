import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float time;
  uniform vec2 resolution;
  uniform vec2 mouse;
  uniform vec3 accentTeal;
  uniform vec3 accentCyan;
  uniform vec3 accentBlue;
  
  varying vec2 vUv;
  
  // Simplex noise function (simplified)
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  
  void main() {
    vec2 uv = vUv;
    uv -= 0.5;
    uv.x *= resolution.x / resolution.y;
    
    float t = time * 0.15;
    
    // Mouse influence (subtle)
    vec2 mouseInfluence = (mouse - 0.5) * 0.04;
    uv += mouseInfluence;
    
    // Domain warping with noise
    vec2 warp1 = vec2(
      noise(uv * 2.0 + vec2(t)),
      noise(uv * 2.0 + vec2(t + 10.0))
    ) * 0.25;
    
    vec2 warp2 = vec2(
      noise(uv * 4.0 + warp1 + vec2(t * 0.8)),
      noise(uv * 4.0 + warp1 + vec2(t * 0.8 + 15.0))
    ) * 0.15;
    
    // Final noise value
    float noiseValue = noise(uv * 3.0 + warp1 * 1.5 + warp2 * 0.8 + vec2(t * 1.2));
    
    // Create flowing mask
    float mask = smoothstep(0.1, 0.9, noiseValue);
    
    // Color mixing with gradient flow
    vec3 color1 = mix(accentTeal, accentCyan, sin(t * 0.5) * 0.5 + 0.5);
    vec3 color2 = mix(accentCyan, accentBlue, cos(t * 0.3) * 0.5 + 0.5);
    vec3 color3 = mix(accentBlue, accentTeal, sin(t * 0.7 + 2.0) * 0.5 + 0.5);
    
    // Multi-layer color blending
    vec3 finalColor = mix(color1, color2, mask);
    finalColor = mix(finalColor, color3, smoothstep(0.3, 0.8, noiseValue));
    
    // Add some variation based on UV
    float uvMask = length(uv * 0.8);
    finalColor = mix(finalColor, color1, uvMask * 0.3);
    
    // Subtle vignette
    float vignette = 1.0 - smoothstep(0.6, 1.2, length(uv));
    finalColor *= 0.8 + 0.4 * vignette;
    
    // Output with alpha for blending
    gl_FragColor = vec4(finalColor, 0.85);
  }
`;

const PlasmaScene = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Mouse tracking
  const mouse = useRef(new THREE.Vector2(0, 0));

  const uniforms = useMemo(() => ({
    time: { value: 0 },
    resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    mouse: { value: new THREE.Vector2(0, 0) },
    accentTeal: { value: new THREE.Vector3(0.125, 0.890, 0.698) },
    accentCyan: { value: new THREE.Vector3(0.098, 0.827, 0.953) },
    accentBlue: { value: new THREE.Vector3(0.165, 0.486, 1.0) },
  }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime;
      materialRef.current.uniforms.mouse.value = mouse.current;
    }
  });

  // Update mouse position
  const handlePointerMove = (event: any) => {
    mouse.current.x = (event.clientX / window.innerWidth);
    mouse.current.y = 1.0 - (event.clientY / window.innerHeight);
  };

  return (
    <mesh ref={meshRef} onPointerMove={handlePointerMove}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

interface LiquidPlasmaProps {
  className?: string;
  intensity?: number;
}

export const LiquidPlasma = ({ className = "", intensity = 1 }: LiquidPlasmaProps) => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    return (
      <div 
        className={`${className} bg-mesh opacity-30`}
        style={{ filter: 'blur(1px)' }}
      />
    );
  }

  return (
    <div className={`${className} overflow-hidden`}>
      <Canvas
        camera={{ position: [0, 0, 1] }}
        style={{ 
          background: 'transparent',
          opacity: intensity 
        }}
        gl={{ 
          alpha: true, 
          antialias: false,
          powerPreference: "low-power"
        }}
        dpr={Math.min(window.devicePixelRatio, 2)}
      >
        <PlasmaScene />
      </Canvas>
    </div>
  );
};