"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Team.module.scss";
import Link from "next/link";
import { sfuCentury, swiss } from "@/fonts";

const teamData = [
  {
    name: "Cong Q La",
    position: "Founder",
    image: "/img/teams/cong_la.webp",
    email: "",
    instagram: "",
    linkedin: "",
  },
  {
    name: "Son C Nguyen",
    position: "Developer",
    image: "/img/teams/son_nguyen.webp",
    email: "",
    instagram: "",
    linkedin: "",
  },
  {
    name: "Huong T Tran",
    position: "Founder",
    image: "/img/teams/huong_tran.webp",
    email: "",
    instagram: "",
    linkedin: "",
  },
  {
    name: "Hung V Nguyen",
    position: "Founder",
    image: "",
    email: "",
    instagram: "",
    linkedin: "",
  },
];

const memberImageSize = 400;

const socialIcons = [
  { key: "email", src: "/img/email-icon.webp", alt: "Email icon" },
  { key: "instagram", src: "/img/ins-icon.webp", alt: "Instagram icon" },
  { key: "linkedin", src: "/img/linkedin-icon.webp", alt: "LinkedIn icon" },
] as const;

/**
 * Downloads every photo and icon of the team tab ahead of time, so opening the
 * tab or hovering a name shows the picture immediately. The size must match the
 * visible <Image> below, otherwise a different file is requested.
 */
export const TeamImagePreloader = () => (
  <div hidden>
    {teamData
      .filter((member) => member.image)
      .map((member) => (
        <Image
          key={member.image}
          src={member.image}
          width={memberImageSize}
          height={memberImageSize}
          alt=""
          loading="eager"
          fetchPriority="low"
        />
      ))}
    {socialIcons.map((icon) => (
      <Image
        key={icon.key}
        src={icon.src}
        width={24}
        height={24}
        alt=""
        loading="eager"
        fetchPriority="low"
      />
    ))}
  </div>
);

const Team = () => {
  const [teamIndex, setTeamIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const handleTeamMemberHover = (index: number) => {
    setTeamIndex(index);
    centerOnIndex(index);
  };
  const handleTeamMemberOut = () => {};

  const centerOnIndex = (index: number) => {
    const container = containerRef.current;
    const item = itemRefs.current[index];
    if (!container || !item) return;

    if (typeof window === "undefined") return;
    if (window.innerWidth > 768) return;

    const halfItemPx = Math.round(item.clientWidth / 2);

    const padPx = Math.max(0, Math.round(window.innerWidth / 2 - halfItemPx));
    container.style.paddingLeft = `${padPx}px`;
    container.style.paddingRight = `${padPx}px`;

    container.style.scrollPaddingInline = `calc(50vw - ${halfItemPx}px)`;

    // Scroll the list only. scrollIntoView would also scroll the page, which
    // made it jump on mobile when the address bar fired a resize event.
    const itemRect = item.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const offset =
      itemRect.left +
      itemRect.width / 2 -
      (containerRect.left + containerRect.width / 2);
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  useEffect(() => {
    const id = window.setTimeout(() => centerOnIndex(teamIndex), 50);
    const onResize = () => centerOnIndex(teamIndex);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("resize", onResize);
    };
  }, [teamIndex]);

  return (
    <div className={styles["wrapper"]}>
      <div className={styles["team-wrapper"]}>
        <div className={styles["team-details"]}>
          {teamIndex !== null ? (
            <>
              {teamData[teamIndex].image ? (
                <Image
                  src={teamData[teamIndex].image}
                  width={memberImageSize}
                  height={memberImageSize}
                  alt={`${teamData[teamIndex].name}'s photo`}
                  className={styles["member-image"]}
                  loading="eager"
                />
              ) : (
                // keeps the layout for members without a photo
                <div
                  className="max-w-full aspect-square"
                  style={{ width: memberImageSize }}
                />
              )}
              <div className={styles["member-info"]}>
                <div
                  className={`${styles["member-position"]} ${sfuCentury.className}`}
                >
                  <p className={styles["position-text"]}>
                    {teamData[teamIndex].position}
                  </p>
                </div>
                <div className={styles["member-link"]}>
                  {socialIcons.map((icon) => {
                    const value = teamData[teamIndex][icon.key];
                    const image = (
                      <Image
                        src={icon.src}
                        width={24}
                        height={24}
                        alt={icon.alt}
                        className={styles["icon"]}
                        loading="eager"
                      />
                    );
                    // an empty href would reload the page and jump to the top
                    if (!value) return <span key={icon.key}>{image}</span>;
                    return (
                      <Link
                        key={icon.key}
                        href={icon.key === "email" ? `mailto:${value}` : value}
                      >
                        {image}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <></>
          )}
        </div>
        <div className={styles["team-list-wrapper"]}>
          <div
            ref={containerRef}
            className={`${styles["team-list"]} ${swiss.className}`}
          >
            {teamData.map((member, index) => (
              <div
                key={index}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={`${styles["team-member"]} ${
                  index === teamIndex ? styles["active"] : ""
                } opacity-50 hover:opacity-100 transform transition duration-300 ease-in-out cursor-pointer`}
                onMouseEnter={() => handleTeamMemberHover(index)}
                onMouseLeave={handleTeamMemberOut}
                onClick={() => {
                  setTeamIndex(index);
                  centerOnIndex(index);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setTeamIndex(index);
                    centerOnIndex(index);
                  }
                }}
              >
                <p className={styles["member-name"]}>{member.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
