"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useEffect } from "react";
import Logo from "../Logo/Logo";
import { Environment, useEnvironment } from "@react-three/drei";
import * as THREE from "three";

// This environment map comes from an external CDN and the logo is not shown
// until it arrives, so request it as soon as this chunk is evaluated.
useEnvironment.preload({ preset: "sunset" });

const mobileBreakpoint = 768;
const desktopScale = 1.2;
const mobileScale = 0.85;
const radiansPerSecond = 0.5;

const NewLogo = () => {
  const logoRef = useRef<THREE.Group | null>(null);
  const startRef = useRef<number | null>(null);
  const { size } = useThree();

  // derived from wall-clock time, so pausing the canvas does not shift the angle
  useFrame(() => {
    if (!logoRef.current) return;
    const now = performance.now();
    startRef.current ??= now;
    logoRef.current.rotation.y =
      ((now - startRef.current) / 1000) * radiansPerSecond;
  });

  useEffect(() => {
    // set initial scale and update when canvas size changes
    if (logoRef.current) {
      const target =
        size.width <= mobileBreakpoint ? mobileScale : desktopScale;
      logoRef.current.scale.set(target, target, target);
    }
  }, [size.width]);

  return <Logo ref={logoRef} />;
};

const LogoCanvas = ({ active }: { active: boolean }) => {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      gl={{
        powerPreference: "high-performance",
        antialias: true,
        failIfMajorPerformanceCaveat: false,
      }}
      camera={{
        fov: 75,
        near: 0.1,
        far: 1000,
        position: [6.5, 1.2, 0],
      }}
    >
      <Suspense fallback={null}>
        <NewLogo />
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
};

export default LogoCanvas;
