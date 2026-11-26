"use client";

import { memo } from "react";
import styles from "./WorksItem.module.scss";
import Image from "next/image";
import { ItemProps } from "../../Works";
import { sfuCentury, swiss } from "@/fonts";

type WorksItemProps = {
  index: number;
  data: ItemProps;
  onHover: (e: React.PointerEvent<HTMLDivElement>) => void;
  onLeave: () => void;
};

const WorksItem = ({ index, data, onHover, onLeave }: WorksItemProps) => {
  return (
    <>
      <div
        className={styles["wrapper"]}
        style={
          index % 2 === 0
            ? { flexDirection: "row" }
            : { flexDirection: "row-reverse" }
        }
      >
        <div
          className={styles["image-wrapper"]}
          onClick={() =>
            window.open(data.link, "_blank", "noopener,noreferrer")
          }
          onPointerMove={onHover}
          onPointerLeave={onLeave}
        >
          <Image
            src={data.img}
            width={680}
            height={485}
            alt={data.title}
            className={styles["image"]}
            loading="eager"
            fetchPriority="low"
          />
        </div>
        <div className={styles["content"]}>
          <div className={styles["content-text"]}>
            <p className={`${styles["title"]} ${sfuCentury.className}`}>
              {data.title}
            </p>
            <p className={`${styles["type"]} ${swiss.className}`}>
              {data.type}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

// memo: the parent re-renders on every pointer move to position the tooltip
export default memo(WorksItem);
