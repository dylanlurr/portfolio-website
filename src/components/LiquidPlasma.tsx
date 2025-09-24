import { useRef, useMemo } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { shaderMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Custom shader material for liquid plasma effect
const LiquidPlasmaMaterial = shaderMaterial(
  {
    time: 0,
    resolution: new THREE.Vector2(1, 1),
    mouse: new THREE.Vector2(0, 0),
    accentTeal: new THREE.Vector3(0.125, 0.890, 0.698), // #20E3B2
    accentCyan: new THREE.Vector3(0.098, 0.827, 0.953), // #19D3F3  
    accentBlue: new THREE.Vector3(0.165, 0.486, 1.0),   // #2A7CFF
  },
  // Vertex shader
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // Fragment shader
  `
    uniform float time;
    uniform vec2 resolution;
    uniform vec2 mouse;
    uniform vec3 accentTeal;
    uniform vec3 accentCyan;
    uniform vec3 accentBlue;
    
    varying vec2 vUv;
    
    // Simplex noise function
    vec3 mod289(vec3 x) {
      return x - floor(x * (1.0 / 289.0)) * 289.0;
    }
    
    vec4 mod289(vec4 x) {
      return x - floor(x * (1.0 / 289.0)) * 289.0;
    }
    
    vec4 permute(vec4 x) {
      return mod289(((x*34.0)+1.0)*x);
    }
    
    vec4 taylorInvSqrt(vec4 r) {
      return 1.79284291400159 - 0.85373472095314 * r;
    }
    
    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      
      i = mod289(i);
      vec4 p = permute(permute(permute(
                 i.z + vec4(0.0, i1.z, i2.z, 1.0))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0))
               + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      
      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
      
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }
    
    void main() {
      vec2 uv = vUv;
      uv -= 0.5;
      uv.x *= resolution.x / resolution.y;
      
      float t = time * 0.15;
      
      // Mouse influence (subtle)
      vec2 mouseInfluence = (mouse - 0.5) * 0.04;
      uv += mouseInfluence;
      
      // Domain warping with multiple noise octaves
      vec2 warp1 = vec2(
        snoise(vec3(uv * 2.0, t)),
        snoise(vec3(uv.yx * 2.0, t + 10.0))
      ) * 0.25;
      
      vec2 warp2 = vec2(
        snoise(vec3(uv * 4.0 + warp1, t * 0.8)),
        snoise(vec3(uv.yx * 4.0 + warp1.yx, t * 0.8 + 15.0))
      ) * 0.15;
      
      // Final noise value
      float noise = snoise(vec3(uv * 3.0 + warp1 * 1.5 + warp2 * 0.8, t * 1.2));
      
      // Create flowing mask
      float mask = smoothstep(0.1, 0.9, noise);
      
      // Color mixing with gradient flow
      vec3 color1 = mix(accentTeal, accentCyan, sin(t * 0.5) * 0.5 + 0.5);
      vec3 color2 = mix(accentCyan, accentBlue, cos(t * 0.3) * 0.5 + 0.5);
      vec3 color3 = mix(accentBlue, accentTeal, sin(t * 0.7 + 2.0) * 0.5 + 0.5);
      
      // Multi-layer color blending
      vec3 finalColor = mix(color1, color2, mask);
      finalColor = mix(finalColor, color3, smoothstep(0.3, 0.8, noise));
      
      // Add some variation based on UV
      float uvMask = length(uv * 0.8);
      finalColor = mix(finalColor, color1, uvMask * 0.3);
      
      // Subtle vignette
      float vignette = 1.0 - smoothstep(0.6, 1.2, length(uv));
      finalColor *= 0.8 + 0.4 * vignette;
      
      // Output with alpha for blending
      gl_FragColor = vec4(finalColor, 0.85);
    }
  `
);

// Extend Three.js with our custom material
extend({ LiquidPlasmaMaterial });

const PlasmaScene = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);

  // Mouse tracking
  const mouse = useRef(new THREE.Vector2(0, 0));

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.time = state.clock.elapsedTime;
      materialRef.current.mouse = mouse.current;
    }
  });

  // Update mouse position
  const handlePointerMove = (event: any) => {
    mouse.current.x = (event.clientX / window.innerWidth);
    mouse.current.y = 1.0 - (event.clientY / window.innerHeight);
  };

  const resolution = useMemo(() => {
    return new THREE.Vector2(window.innerWidth, window.innerHeight);
  }, []);

  return (
    <mesh ref={meshRef} onPointerMove={handlePointerMove}>
      <planeGeometry args={[2, 2]} />
      {/* @ts-ignore */}
      <liquidPlasmaMaterial 
        ref={materialRef}
        resolution={resolution}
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