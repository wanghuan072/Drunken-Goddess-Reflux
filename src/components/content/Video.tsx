"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import styles from "@/style/content.module.css";
import { shotUrl } from "@/config/gameplay-media";

const posters: Record<string,string> = {
  SRFDW2Pm9nk: shotUrl("femme-leaning"),
  ObeBlUXIzqM: shotUrl("femme-table"),
};

export default function Video({ video, watchPage = false }: { watchPage?: boolean; video: { id: string; title: string; creator: string } }) {
  const [loaded, setLoaded] = useState(false);
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const poster = posters[video.id] ?? "/images/pandemonium.webp";
  return <figure className={styles.video}>
    <div className={styles.videoFrame}>{(loaded || watchPage) ?
      <iframe title={video.title} src={"https://www.youtube-nocookie.com/embed/" + video.id + (loaded?"?autoplay=1":"")} loading={watchPage?"lazy":undefined} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/> :
      <button aria-label={"Play " + video.title} type="button" onClick={() => setLoaded(true)}>
        <Image src={thumbnailFailed?poster:"https://i.ytimg.com/vi/" + video.id + "/hqdefault.jpg"} onError={()=>setThumbnailFailed(true)} alt="" fill sizes="(max-width: 768px) 100vw, 660px" unoptimized/>
        <span><Play fill="currentColor" size={22}/></span>
      </button>}
    </div>
    <figcaption><a href={"https://www.youtube.com/watch?v=" + video.id}>{video.title} · {video.creator}</a></figcaption>
  </figure>;
}
