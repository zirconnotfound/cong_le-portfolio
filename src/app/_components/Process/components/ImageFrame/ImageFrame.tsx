"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef, useEffect } from "react";
import { initLenis } from "@/lib/lenis";
import styles from "./ImageFrame.module.scss";

type ImageFrameProps = {
  imgs: string[];
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  /** download the layers before they are scrolled into view */
  preload: boolean;
};

const ImageFrame = ({ imgs, wrapperRef, preload }: ImageFrameProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const createdTriggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => setTimeout(r, 3000));
      if (!mounted) return;

      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.defaults({ scroller: window });

      initLenis();
      gsap.ticker.lagSmoothing(0);

      if (!containerRef.current) return;

      const pre = ScrollTrigger.getAll().slice();

      const container = containerRef.current;
      const layers = Array.from(container.children) as HTMLElement[];

      gsap.set(layers[0], { clipPath: "inset(0% 0% 0% 0%)" });

      layers.forEach((layer, i) => {
        if (i === 0) return;

        gsap.to(layer, {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef?.current,
            // functions, so a resize re-computes them on refresh
            start: () => `top+=${(i - 1 + 0.1) * window.innerHeight} top`,
            end: () => `+=${window.innerHeight * 0.8}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      const post = ScrollTrigger.getAll();
      createdTriggersRef.current = post.filter((t) => !pre.includes(t));

      ScrollTrigger.refresh();
    };

    init();

    return () => {
      mounted = false;
      createdTriggersRef.current.forEach((t) => {
        try {
          t.kill();
        } catch {}
      });
    };
    // run once: without the dependency list every re-render of the page killed
    // the triggers and only recreated them 3 seconds later
  }, [wrapperRef]);

  return (
    <div className={styles["scroll-container"]}>
      <div className={styles["stack"]} ref={containerRef}>
        {imgs.map((src, index) => (
          <Image
            className={styles["layer"]}
            key={index}
            src={src}
            alt={`Image ${index + 1}`}
            /* increase intrinsic size & quality to avoid browser upscaling a tiny image */
            width={1920}
            height={1080}
            // the layers cover an 80vw x 80vh box with 5:3 images
            sizes="max(80vw, 134vh)"
            quality={85}
            loading={preload ? "eager" : "lazy"}
            fetchPriority="low"
          />
        ))}
      </div>
    </div>
  );
};

export default ImageFrame;
