/* eslint-disable @typescript-eslint/no-explicit-any */
import { Suspense } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { a, useSpring, SpringValue } from "@react-spring/three";
import { Environment, Lightformer } from "@react-three/drei";
import Logo from "../Logo/Logo";

const startRotation = [
  (146 / 180) * Math.PI,
  (-16 / 180) * Math.PI,
  (-201 / 180) * Math.PI,
];
const endRotation = [
  (138 / 180) * Math.PI,
  (16 / 180) * Math.PI,
  (-152 / 180) * Math.PI,
];

// Must live at module level: a component declared inside MovingLogo would be
// remounted on every toggle, reloading the logo and rebuilding the environment.
function ResponsiveLogo({
  isClicked,
  rotation,
}: {
  isClicked: boolean;
  rotation: SpringValue<number[]>;
}) {
  const { size } = useThree();

  // determine a scale factor based on viewport width (pixels)
  const isMobile = size.width <= 768;
  const targetScale = isMobile ? 0.6 : 1.2;

  const { scale } = useSpring({
    scale: [targetScale, targetScale, targetScale],
    config: { mass: 1, tension: 140, friction: 46 },
  });

  return (
    <a.group rotation={rotation as any}>
      <a.group scale={scale as any}>
        <Logo />
      </a.group>
      <Environment files="/hdr/fireplace_1k.hdr">
        <Lightformer
          intensity={2}
          position={!isClicked ? [-2, -2, -3] : [1, -2, -1]}
          scale={[10, 10, 1]}
        />
      </Environment>
    </a.group>
  );
}

type MovingLogoProps = {
  isClicked: boolean;
  /** false while the logo is far outside the viewport */
  active: boolean;
};

const MovingLogo = ({ isClicked, active }: MovingLogoProps) => {
  // top-level spring for rotation so toggling `isClicked` interpolates smoothly
  const { rotation } = useSpring({
    rotation: isClicked ? endRotation : startRotation,
    config: { mass: 1, tension: 140, friction: 46 },
  });

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      gl={{
        powerPreference: "high-performance",
        antialias: true,
        failIfMajorPerformanceCaveat: false,
      }}
    >
      <Suspense fallback={null}>
        <ResponsiveLogo isClicked={isClicked} rotation={rotation} />
      </Suspense>
    </Canvas>
  );
};

export default MovingLogo;
