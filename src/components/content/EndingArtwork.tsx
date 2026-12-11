"use client";

import Image from "next/image";
import { useState } from "react";
import s from "@/style/content.module.css";

export default function EndingArtwork({ name, artwork }: {
  name: string;
  artwork: { src: string; width: number; height: number };
}) {
  const [revealed, setRevealed] = useState(false);
  return <div className={s.endingArtwork}>
    <button type="button" aria-expanded={revealed} onClick={()=>setRevealed(value=>!value)}>
      {revealed ? "Hide ending image" : "Reveal ending image"}
    </button>
    {revealed&&<figure>
      <a href={artwork.src}><Image {...artwork} alt={`${name} in-game ending image`} unoptimized/></a>
    </figure>}
  </div>;
}
