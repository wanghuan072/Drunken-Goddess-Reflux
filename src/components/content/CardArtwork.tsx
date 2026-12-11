"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "@/style/card-artwork.module.css";

const ranks = [
  { level: 1, label: "Lv. 1" },
  { level: 2, label: "Lv. 2" },
  { level: 3, label: "Lv. 3" },
  { level: 4, label: "Lv. MAX" },
] as const;

export default function CardArtwork({ slug, name }: { slug: string; name: string }) {
  const [rank, setRank] = useState<(typeof ranks)[number]>(ranks[0]);
  const artwork = `/images/cards/${slug}-level-${rank.level}.webp`;

  return <figure className={styles.gallery}>
    <a className={styles.preview} href={artwork} aria-label={`Open full-size ${name} ${rank.label} artwork`}>
      <Image src={artwork} width={452} height={800} alt={`${name} ${rank.label} card artwork`} unoptimized/>
    </a>
    <div className={styles.switcher} role="group" aria-label="Card artwork level">
      {ranks.map(option => <button type="button" key={option.level} aria-pressed={option.level===rank.level} onClick={()=>setRank(option)}>
        {option.label}
      </button>)}
    </div>
  </figure>;
}
