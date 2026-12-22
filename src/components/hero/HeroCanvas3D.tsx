import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface PointerRef {
  x: number;
  y: number;
}

const FLUID_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FLUID_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uThemeMix;
  varying vec2 vUv;

  // Smooth organic cosine palette tuned strictly to InteractUp DESIGN.md:
  // Light: #F6F8FC base + soft indigo mist + subtle #1D4ED8 / #5B21B6 light bloom
  // Dark:  #0B0D12 deep charcoal ink (never #000) + ambient low-opacity #5B21B6 / #1D4ED8 fog
  void main() {
    vec2 uv = vUv;
    vec2 p = uv - 0.5;
    p.x *= uResolution.x / max(uResolution.y, 1.0);

    vec2 mouseOffset = uPointer * vec2(0.18, 0.14);
    float t = uTime * 0.24;

    float w1 = sin(p.x * 2.3 + t + cos(p.y * 2.0 - t * 0.7) * 0.85);
    float w2 = cos(p.y * 2.6 - t * 0.85 + sin(p.x * 1.9 + t * 0.5) * 0.9);
    float w3 = sin((p.x + p.y) * 1.8 + t * 0.6);

    float poolBlue = smoothstep(1.18, 0.0, length(p - vec2(0.34 + mouseOffset.x, 0.18 + mouseOffset.y + w1 * 0.08)));
    float poolPurple = smoothstep(1.08, 0.0, length(p - vec2(0.55 - mouseOffset.x * 0.6, -0.22 + mouseOffset.y + w2 * 0.09)));
    float poolSoft = smoothstep(1.28, 0.0, length(p - vec2(-0.2 + w3 * 0.12, -0.32 + w1 * 0.06)));

    // Light theme palette (bright warm off-white after ACESFilmicToneMapping + faint single emerald tint)
    vec3 lightBase = vec3(1.22, 1.22, 1.19);
    vec3 lightMist = vec3(1.06, 1.10, 1.07);
    vec3 blue = vec3(0.016, 0.471, 0.341);        // #047857 single accent
    vec3 purple = vec3(0.063, 0.725, 0.506);      // #10B981 single accent

    vec3 lightCol = mix(lightBase, lightMist, clamp(0.22 + 0.12 * w3 + poolSoft * 0.25, 0.0, 0.55));
    lightCol = mix(lightCol, blue, poolBlue * 0.07);
    lightCol = mix(lightCol, purple, poolPurple * 0.05);

    // Dark theme palette (deep neutral charcoal, never #000, never navy-purple)
    vec3 darkBase = vec3(0.067, 0.067, 0.075);    // #111113
    vec3 darkMist = vec3(0.094, 0.094, 0.106);    // #18181B
    vec3 darkPurple = vec3(0.063, 0.725, 0.506);  // #10B981 subtle single accent
    vec3 darkBlue = vec3(0.063, 0.52, 0.38);

    vec3 darkCol = mix(darkBase, darkMist, clamp(0.28 + 0.16 * w3 + poolSoft * 0.34, 0.0, 0.72));
    darkCol = mix(darkCol, darkBlue, poolBlue * 0.08);
    darkCol = mix(darkCol, darkPurple, poolPurple * 0.06);

    vec3 col = mix(lightCol, darkCol, uThemeMix);

    // Subtle silky sheen band
    float sheen = smoothstep(0.08, 0.0, abs(w1 * 0.22 + w2 * 0.18 - 0.05));
    col += mix(vec3(0.025, 0.03, 0.045), vec3(0.04, 0.05, 0.08), uThemeMix) * sheen * (0.4 + poolBlue * 0.6);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function FluidGradientBackdrop({
  pointer,
  reducedMotion,
  isDark,
  paused,
}: {
  pointer: React.MutableRefObject<PointerRef>;
  reducedMotion: boolean;
  isDark: boolean;
  paused: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const timeRef = useRef(0);
  const themeMixRef = useRef(isDark ? 1 : 0);
  const smoothPtr = useRef(new THREE.Vector2(0, 0));
  const { size, viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uThemeMix: { value: isDark ? 1 : 0 },
    }),
    []
  );

  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }
  }, [size.width, size.height]);

  useEffect(() => {
    return () => {
      matRef.current?.dispose();
    };
  }, []);

  useFrame((_, delta) => {
    if (paused) return;
    const dt = Math.min(delta, 0.05);
    if (!reducedMotion) {
      timeRef.current += dt;
    }
    smoothPtr.current.x = THREE.MathUtils.lerp(smoothPtr.current.x, pointer.current.x, 0.06);
    smoothPtr.current.y = THREE.MathUtils.lerp(smoothPtr.current.y, pointer.current.y, 0.06);
    themeMixRef.current = THREE.MathUtils.lerp(themeMixRef.current, isDark ? 1 : 0, 0.1);

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = timeRef.current;
      matRef.current.uniforms.uPointer.value.copy(smoothPtr.current);
      matRef.current.uniforms.uThemeMix.value = themeMixRef.current;
    }
  });

  // Oversize slightly so pointer parallax & wide screens never expose edges
  const scaleW = Math.max(viewport.width * 2.2, 18);
  const scaleH = Math.max(viewport.height * 2.2, 12);

  return (
    <mesh position={[0, 0, -4.5]} scale={[scaleW, scaleH, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={FLUID_VERT}
        fragmentShader={FLUID_FRAG}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * Realistic sculpted physical 3D civic centerpiece:
 * Polished metallic-ceramic TorusKnot core, nested orbital gyro rings, and floating depth nodes.
 * Uses clamped delta + own elapsed time (no deprecated THREE.Clock calls).
 */
function CivicSculpture({
  pointer,
  scrollRef,
  reducedMotion,
  isDark,
  paused,
  onFirstFrame,
}: {
  pointer: React.MutableRefObject<PointerRef>;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isDark: boolean;
  paused: boolean;
  onFirstFrame?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);
  const signaled = useRef(false);
  const { viewport } = useThree();

  const isNarrow = viewport.width < 7;

  const { positions, colors } = useMemo(() => {
    const count = 180;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cBlue = new THREE.Color('#10B981');
    const cPurple = new THREE.Color('#52525B');
    const cNavy = new THREE.Color('#27272A');

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.6 + ((i * 19) % 100) * 0.024;
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.cos(phi) * 0.85;
      pos[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const picked = i % 3 === 0 ? cPurple : i % 3 === 1 ? cBlue : cNavy;
      col[i * 3] = picked.r;
      col[i * 3 + 1] = picked.g;
      col[i * 3 + 2] = picked.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useEffect(() => {
    return () => {
      if (pointsRef.current) {
        pointsRef.current.geometry.dispose();
      }
      if (coreRef.current) {
        coreRef.current.geometry.dispose();
      }
      if (wireRef.current) {
        wireRef.current.geometry.dispose();
      }
      if (innerRingRef.current) {
        innerRingRef.current.geometry.dispose();
      }
      if (outerRingRef.current) {
        outerRingRef.current.geometry.dispose();
      }
    };
  }, []);

  useFrame((_, delta) => {
    if (!signaled.current) {
      signaled.current = true;
      onFirstFrame?.();
    }
    if (paused) return;

    // Update wireframe material color smoothly with theme without remounting Canvas
    if (wireRef.current && wireRef.current.material instanceof THREE.MeshStandardMaterial) {
      wireRef.current.material.color.lerp(
        new THREE.Color(isDark ? '#94A3B8' : '#0F172A'),
        0.1
      );
      wireRef.current.material.opacity = THREE.MathUtils.lerp(
        wireRef.current.material.opacity,
        isDark ? 0.24 : 0.18,
        0.1
      );
    }

    const dt = Math.min(delta, 0.05);
    if (reducedMotion) return;

    timeRef.current += dt;
    const t = timeRef.current;

    const scrollTurn = scrollRef.current * 0.9;
    const targetX = pointer.current.y * 0.28 + Math.sin(t * 0.45) * 0.08 + scrollTurn * 0.35;
    const targetY = pointer.current.x * 0.36 + t * 0.18 + scrollTurn;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.06);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.06);
      groupRef.current.position.y = Math.sin(t * 0.65) * 0.12 + (isNarrow ? -0.3 : 0.05);
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += dt * 0.18;
      coreRef.current.rotation.z += dt * 0.12;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += dt * 0.32;
      innerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.12;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.2;
      outerRingRef.current.rotation.y = -0.35 + Math.cos(t * 0.4) * 0.15;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= dt * 0.05;
    }
  });

  const basePosX = isNarrow ? 0.35 : 0.45;
  const baseScale = isNarrow ? 0.85 : 1.18;

  return (
    <group ref={groupRef} position={[basePosX, 0.05, 0]} scale={baseScale}>
      {/* Realistic glossy sculptural core */}
      <mesh ref={coreRef}>
        <torusKnotGeometry args={[0.92, 0.24, 128, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#27272A"
          emissive="#10B981"
          emissiveIntensity={0.14}
          metalness={0.55}
          roughness={0.22}
          clearcoat={0.85}
          clearcoatRoughness={0.14}
          reflectivity={0.9}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Architectural wireframe halo */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshStandardMaterial
          color="#52525B"
          wireframe
          transparent
          opacity={0.28}
          roughness={0.35}
        />
      </mesh>

      {/* Inner single-accent orbital ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.05, 0.024, 16, 84]} />
        <meshPhysicalMaterial
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={0.35}
          metalness={0.5}
          roughness={0.22}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Outer neutral orbital ring */}
      <mesh ref={outerRingRef} rotation={[-Math.PI / 4, -0.35, 0]}>
        <torusGeometry args={[2.65, 0.015, 16, 96]} />
        <meshPhysicalMaterial
          color="#71717A"
          emissive="#27272A"
          emissiveIntensity={0.1}
          metalness={0.55}
          roughness={0.25}
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Softly colored floating constellation nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.06}
          transparent
          opacity={0.62}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

interface HeroCanvas3DProps {
  pointer: React.MutableRefObject<PointerRef>;
  scrollRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  isDark: boolean;
  paused?: boolean;
  onFirstFrame?: () => void;
}

export default function HeroCanvas3D({
  pointer,
  scrollRef,
  reducedMotion,
  isDark,
  paused = false,
  onFirstFrame,
}: HeroCanvas3DProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        frameloop={reducedMotion || paused ? 'demand' : 'always'}
        onCreated={() => {
          requestAnimationFrame(() => onFirstFrame?.());
        }}
      >
        <color attach="background" args={[isDark ? '#111113' : '#F7F7F5']} />
        <ambientLight intensity={isDark ? 0.85 : 0.95} />
        <directionalLight position={[5, 6, 5]} intensity={isDark ? 1.8 : 1.6} color="#FFFFFF" />
        <directionalLight position={[-4, -2, 3]} intensity={isDark ? 0.9 : 0.6} color="#10B981" />
        <pointLight position={[3, 2, 4]} intensity={isDark ? 1.1 : 0.8} color="#F4F4F5" distance={14} />

        <FluidGradientBackdrop
          pointer={pointer}
          reducedMotion={reducedMotion}
          isDark={isDark}
          paused={paused}
        />
        <CivicSculpture
          pointer={pointer}
          scrollRef={scrollRef}
          reducedMotion={reducedMotion}
          isDark={isDark}
          paused={paused}
          onFirstFrame={onFirstFrame}
        />
      </Canvas>
    </div>
  );
}
