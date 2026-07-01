"use client";

/**
 * HeroScene — cinematic 3D hero scene for CodeCreativityBD.
 *
 * A floating, slowly auto-rotating icosahedron (solid distorted core + cyan
 * wireframe cage) lit with brand-colored point lights, surrounded by a handful
 * of small bobbing octahedron orbs. Mouse-parallax tilt. Transparent canvas so
 * the page's deep-space background shows through.
 *
 * Self-contained: depends only on `three`, `@react-three/fiber`, `@react-three/drei`.
 * No shadcn/ui, no framer-motion.
 */

import * as React from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  MeshDistortMaterial,
  Icosahedron,
  Octahedron,
  Float,
} from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface HeroSceneProps {
  /** Disable auto-rotation, distortion animation and mouse parallax. */
  reducedMotion?: boolean;
  /** Optional className applied to the wrapper div. */
  className?: string;
}

/* ------------------------------------------------------------------ */
/* Brand palette                                                       */
/* ------------------------------------------------------------------ */

const BRAND = {
  bg: "#05060A",
  violet: "#6C5CE7",
  cyan: "#00D9FF",
  magenta: "#FF6B9D",
} as const;

/* ------------------------------------------------------------------ */
/* Centerpiece                                                         */
/* ------------------------------------------------------------------ */

/**
 * Solid distorted violet core + cyan wireframe cage, nested in a parallax-tilt
 * group and an auto-spin group.
 *
 * Triangle budget:
 *  - core  icosahedron detail 3  → 1,280 tris
 *  - cage  icosahedron detail 1  →    80 tris
 *  total centerpiece ≈ 1,360 tris  (well under 5k)
 */
function Centerpiece({ reducedMotion }: { reducedMotion: boolean }) {
  // Outer group: mouse-parallax tilt.
  const tiltRef = React.useRef<THREE.Group>(null);
  // Inner group: continuous Y spin.
  const spinRef = React.useRef<THREE.Group>(null);

  // Normalized pointer (-1..1) from R3F state.
  const pointer = useThree((state) => state.pointer);

  useFrame((_, delta) => {
    const tilt = tiltRef.current;
    const spin = spinRef.current;
    if (!tilt || !spin) return;

    // Clamp delta to avoid huge jumps on tab refocus.
    const dt = Math.min(delta, 1 / 30);

    if (reducedMotion) {
      // Hold a single pleasing static pose — no spin, no parallax.
      tilt.rotation.x = THREE.MathUtils.lerp(tilt.rotation.x, 0.12, 0.05);
      tilt.rotation.y = THREE.MathUtils.lerp(tilt.rotation.y, -0.2, 0.05);
      tilt.rotation.z = THREE.MathUtils.lerp(tilt.rotation.z, 0.04, 0.05);
      return;
    }

    // Slow cinematic auto-spin on Y.
    spin.rotation.y += dt * 0.18;

    // Subtle mouse parallax — tilt group eases toward pointer offset.
    const targetX = pointer.y * 0.3;
    const targetY = pointer.x * 0.45;
    const targetZ = pointer.x * 0.12;
    tilt.rotation.x = THREE.MathUtils.lerp(tilt.rotation.x, targetX, 0.045);
    tilt.rotation.y = THREE.MathUtils.lerp(tilt.rotation.y, targetY, 0.045);
    tilt.rotation.z = THREE.MathUtils.lerp(tilt.rotation.z, targetZ, 0.03);
  });

  return (
    <group ref={tiltRef}>
      <group ref={spinRef}>
        {/* Solid distorted core — violet with emissive glow. */}
        <Icosahedron args={[1.3, 3]}>
          <MeshDistortMaterial
            color={BRAND.violet}
            emissive={BRAND.violet}
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.55}
            distort={0.4}
            speed={reducedMotion ? 0 : 1.1}
            // Slight clearcoat-like sheen via env-less metalness.
          />
        </Icosahedron>

        {/* Cyan wireframe cage — sits just outside the core for depth. */}
        <Icosahedron args={[1.56, 1]}>
          <meshBasicMaterial
            color={BRAND.cyan}
            wireframe
            transparent
            opacity={0.32}
            toneMapped={false}
          />
        </Icosahedron>

        {/* Magenta accent halo — a faint larger wireframe for color triad. */}
        <Icosahedron args={[1.82, 0]}>
          <meshBasicMaterial
            color={BRAND.magenta}
            wireframe
            transparent
            opacity={0.08}
            toneMapped={false}
          />
        </Icosahedron>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Floating orbs                                                       */
/* ------------------------------------------------------------------ */

interface OrbConfig {
  position: [number, number, number];
  color: string;
  scale: number;
  speed: number;
}

const ORBS: OrbConfig[] = [
  { position: [-2.7, 1.3, -1.2], color: BRAND.violet, scale: 0.16, speed: 1.6 },
  { position: [2.6, -1.1, -0.6], color: BRAND.cyan, scale: 0.18, speed: 1.9 },
  { position: [-2.3, -1.5, 0.4], color: BRAND.magenta, scale: 0.13, speed: 1.4 },
  { position: [2.9, 1.5, -1.4], color: BRAND.cyan, scale: 0.14, speed: 2.1 },
  { position: [0.4, 2.3, -1.6], color: BRAND.violet, scale: 0.12, speed: 1.7 },
];

function FloatingOrbs({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {ORBS.map((orb, i) => (
        <Float
          key={i}
          speed={reducedMotion ? 0 : orb.speed}
          rotationIntensity={reducedMotion ? 0 : 1.2}
          floatIntensity={reducedMotion ? 0 : 1.6}
          floatingRange={reducedMotion ? [0, 0] : [-0.15, 0.15]}
        >
          <Octahedron args={[orb.scale, 0]} position={orb.position}>
            <meshStandardMaterial
              color={orb.color}
              emissive={orb.color}
              emissiveIntensity={1.4}
              roughness={0.25}
              metalness={0.4}
              toneMapped={false}
            />
          </Octahedron>
        </Float>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Scene contents (lights + objects)                                   */
/* ------------------------------------------------------------------ */

function SceneContents({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {/* Lighting — ambient base + three brand-colored point lights for
          dramatic rim lighting. decay={0} keeps intensities predictable. */}
      <ambientLight intensity={0.55} />
      <pointLight
        position={[-5, 3, 4]}
        intensity={2.4}
        color={BRAND.violet}
        decay={0}
      />
      <pointLight
        position={[5, -2, 3]}
        intensity={2.4}
        color={BRAND.cyan}
        decay={0}
      />
      <pointLight
        position={[0, 4, -3]}
        intensity={1.3}
        color={BRAND.magenta}
        decay={0}
      />

      <Centerpiece reducedMotion={reducedMotion} />
      <FloatingOrbs reducedMotion={reducedMotion} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Error boundary — keeps a WebGL failure from crashing the page.      */
/* The parent renders a CSS fallback behind this component.            */
/* ------------------------------------------------------------------ */

interface BoundaryProps {
  children: React.ReactNode;
  onError?: () => void;
}
interface BoundaryState {
  hasError: boolean;
}

class HeroCanvasBoundary extends React.Component<BoundaryProps, BoundaryState> {
  constructor(props: BoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown): void {
    console.warn("[HeroScene] WebGL/3D error — falling back to CSS:", error);
    this.props.onError?.();
  }

  render(): React.ReactNode {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/* HeroScene                                                           */
/* ------------------------------------------------------------------ */

export function HeroScene({
  reducedMotion = false,
  className,
}: HeroSceneProps) {
  const [failed, setFailed] = React.useState(false);

  // Gracefully handle WebGL context loss (e.g. GPU crash / tab backgrounding
  // on some drivers). Render null so the parent's CSS fallback shows through.
  const handleContextLost = React.useCallback(() => {
    setFailed(true);
  }, []);

  if (failed) return null;

  return (
    <div
      className={className}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      aria-hidden="true"
    >
      <HeroCanvasBoundary onError={() => setFailed(true)}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop="always"
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            canvas.addEventListener(
              "webglcontextlost",
              (e: Event) => {
                e.preventDefault();
                handleContextLost();
              },
              false
            );
          }}
        >
          <SceneContents reducedMotion={reducedMotion} />
        </Canvas>
      </HeroCanvasBoundary>
    </div>
  );
}

export default HeroScene;
