"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./NavBar.module.scss";
import { swiss } from "@/fonts";
import { initLenis, scrollToTarget } from "@/lib/lenis";

const sections = [
  { id: "about", label: "About" },
  { id: "works", label: "Works" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

const handleNavigate = (
  e: React.MouseEvent<HTMLAnchorElement>,
  id: string
) => {
  // keep "open in new tab" and friends working
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  window.history.pushState(null, "", `#${id}`);
  scrollToTarget(id);
};

const NavBar = ({ isWhite }: { isWhite: boolean }) => {
  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // allow one frame so CSS transition runs
    requestAnimationFrame(() => setVisible(true));
  }, []);

  // while the mobile menu is open: freeze the page behind it, close on Escape
  // or when the window grows to the desktop layout
  useEffect(() => {
    if (!mobileOpen) return;
    const lenis = initLenis();
    lenis.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      lenis.start();
    };
  }, [mobileOpen]);

  const links = (
    <>
      {sections.map(({ id, label }) => (
        <Link
          key={id}
          href={`#${id}`}
          className={styles["link"]}
          onClick={(e) => handleNavigate(e, id)}
        >
          <span className={styles["text"]}>{label}</span>
        </Link>
      ))}
    </>
  );

  return (
    <>
      {/* Desktop / wide navigation */}
      <div
        className={`${styles["navigation"]} ${swiss.className} ${
          visible ? styles.visible : ""
        }`}
      >
        {links}
      </div>

      {/* Mobile: burger button + slide-down panel */}
      <div className={styles["mobile"]}>
        <button
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          className={`${styles["burger"]} ${mobileOpen ? styles["open"] : ""} ${
            isWhite ? "" : styles["black"]
          }`}
          onClick={() => setMobileOpen((s) => !s)}
        >
          {/* simple burger icon: three bars */}
          <span className={styles["burger-bar"]} aria-hidden />
          <span className={styles["burger-bar"]} aria-hidden />
          <span className={styles["burger-bar"]} aria-hidden />
        </button>

        <nav
          id="mobile-nav"
          className={`${styles["mobile-nav"]} ${
            mobileOpen ? styles["open"] : ""
          } ${swiss.className}`}
          onClick={() => setMobileOpen(false)}
          // the closed panel is off screen: keep its links out of the tab order
          inert={!mobileOpen}
        >
          <div className={styles["mobile-nav-content"]}>{links}</div>
        </nav>
      </div>
    </>
  );
};

export default NavBar;
