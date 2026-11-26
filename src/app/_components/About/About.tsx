"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useInView as useVisibility } from "react-intersection-observer";
import styles from "./About.module.scss";
import Description from "./Description/Description";
import Team, { TeamImagePreloader } from "./Team/Team";
import { swiss, sfuCentury } from "@/fonts";
import dynamic from "next/dynamic";

const MovingLogo = dynamic(
  () => import("@/components/3d/MovingLogo/MovingLogo"),
  { ssr: false, loading: () => null }
);

const About = () => {
  const [isAbout, setIsAbout] = useState(true);
  const [isFading, setIsFading] = useState(false);

  const selectTab = (showAbout: boolean) => {
    // clicking the tab that is already open must not switch to the other one
    if (isFading || showAbout === isAbout) return;
    setIsFading(true);

    setTimeout(() => {
      setIsFading(false);
      setIsAbout(showAbout);
    }, 300);
  };

  // render the 3D logo only while it is close to the viewport
  const { ref: logoRef, inView: isLogoNear } = useVisibility({
    rootMargin: "100% 0px",
    initialInView: true,
  });

  // 👇 In-view detection
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  // once:true → only trigger once when scrolling down

  return (
    <motion.div
      ref={ref}
      id="about"
      className={`${styles["wrapper"]} ${swiss.className}`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}} // will not reset when scrolling up
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        ref={logoRef}
        className={`${
          styles["sidebar-logo"]
        } transition-transform duration-600 ${
          isAbout ? "translate-y-0 -translate-x-[5%]" : "translate-y-[55%]"
        }`}
      >
        <MovingLogo isClicked={isAbout} active={isLogoNear} />
      </div>
      <div className={styles["sidebar"]}>
        <div
          className={`${styles["slogan-wrapper"]} ${sfuCentury.className} ${
            isAbout ? "invisible" : ""
          }`}
        >
          <p className={styles["slogan-text"]}>
            Great work result from great team
          </p>
        </div>
        <div
          className={`${styles["sidebar-content"]} ${
            isAbout ? styles["active"] : ""
          }`}
        >
          <div
            className={styles["sidebar-text"]}
            onClick={() => selectTab(true)}
          >
            About
          </div>
        </div>
        <div
          className={`${styles["sidebar-content"]} ${
            isAbout ? "" : styles["active"]
          }`}
        >
          <div
            className={styles["sidebar-text"]}
            onClick={() => selectTab(false)}
          >
            Team
          </div>
        </div>
      </div>
      <div
        className={`${styles["content"]} transition-opacity duration-300 
          ${isFading ? "opacity-0" : "opacity-100"}`}
      >
        {isAbout ? <Description /> : <Team />}
      </div>
      <TeamImagePreloader />
    </motion.div>
  );
};

export default About;
