"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import styles from "./RotatingLogo.module.scss";

// Only the WebGL part is lazy loaded, so the wordmark (the largest image of the
// first screen) is in the server HTML and does not wait for three.js.
const LogoCanvas = dynamic(() => import("./LogoCanvas"), {
  ssr: false,
  loading: () => null,
});

const RotatingLogo = ({ active }: { active: boolean }) => {
  return (
    <div className={styles["logo-container"]}>
      <div className={styles["webver"]}>
        <Image
          src="/img/webver.webp"
          alt="webver"
          width={1363}
          height={363}
          sizes="90vw"
          className={styles["webver-image"]}
          fetchPriority="high"
          priority
        />
      </div>
      <LogoCanvas active={active} />
    </div>
  );
};

export default RotatingLogo;
