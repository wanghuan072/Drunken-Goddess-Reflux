import Image from "next/image";
import { gameplay, shotUrl, type Shot } from "@/config/gameplay-media";
import s from "@/style/content.module.css";

export default function GameplayShot({ shot }: { shot: Shot }) {
  const [alt, title] = gameplay[shot];
  return <figure className={s.gameplay}>
    <a href={shotUrl(shot)}><Image src={shotUrl(shot)} alt={alt} width={1600} height={900} sizes="(max-width:768px) 94vw, 690px" unoptimized/></a>
    <figcaption>{title} · Alliance Arts / Steam screenshot</figcaption>
  </figure>;
}

