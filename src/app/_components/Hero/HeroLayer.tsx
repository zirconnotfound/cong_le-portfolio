"use client";

import { useEffect, useState } from "react";
import RotatingLogo from "@/components/3d/RotatingLogo/RotatingLogo";
import Hero from "./Hero";

type HeroLayerProps = {
  /** The opaque content that scrolls up over the fixed hero. */
  coverRef: React.RefObject<HTMLDivElement | null>;
};

const HeroLayer = ({ coverRef }: HeroLayerProps) => {
  const [isCovered, setIsCovered] = useState(false);

  // The hero is position: fixed, so it stays "in the viewport" forever.
  // Once the content fully covers it, stop painting and rendering it.
  useEffect(() => {
    const update = () => {
      const cover = coverRef.current;
      if (cover) setIsCovered(cover.getBoundingClientRect().top <= -2);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [coverRef]);

  return (
    <div
      className="fixed top-0 left-0 w-full z-10 flex flex-col items-center justify-center mt-[4rem]"
      style={isCovered ? { visibility: "hidden" } : undefined}
    >
      <Hero />
      <RotatingLogo active={!isCovered} />
    </div>
  );
};

export default HeroLayer;
