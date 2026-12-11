"use client";

import { useEffect, useRef, useState } from "react";
import s from "@/style/page/tools.module.css";

export default function MemeMaker() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [picture, setPicture] = useState("/images/pandemonium.webp");
  const [top, setTop] = useState("");
  const [bottom, setBottom] = useState("");
  const [size, setSize] = useState(60);
  const [color, setColor] = useState("#fff0f7");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => () => { if (picture.startsWith("blob:")) URL.revokeObjectURL(picture); }, [picture]);
  useEffect(() => {
    const image = new window.Image();
    let active = true;
    image.onload = () => {
      const ctx = canvas.current?.getContext("2d");
      if (!active || !ctx) return;
      const {width, height} = ctx.canvas;
      const factor = Math.max(width/image.width,height/image.height);
      ctx.drawImage(image,(width-image.width*factor)/2,(height-image.height*factor)/2,image.width*factor,image.height*factor);
      ctx.font = "bold "+size+"px Arial";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.lineWidth = Math.max(4,size/10);
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#170d19";
      ctx.fillStyle = color;
      for (const [text,y] of [[top,size/2+22],[bottom,height-size/2-22]] as const) {
        ctx.strokeText(text,width/2,y,width-48);
        ctx.fillText(text,width/2,y,width-48);
      }
      setReady(true);
    };
    image.onerror = () => { if (active) {setError("This image could not be opened."); setReady(false);} };
    image.src = picture;
    return () => {active = false;};
  }, [picture,top,bottom,size,color]);

  function download() {
    canvas.current?.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "pandemonium-meme.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url),1000);
    });
  }
  return <div className={s.memeStudio}>
    <figure className={s.memePreview}><canvas className={s.canvas} ref={canvas} width={1200} height={630} aria-label="Meme preview"/><figcaption>Live preview</figcaption></figure>
    <div className={s.memeControls}>
    <div className={s.fields}>
      <label>Top caption<input maxLength={110} value={top} onChange={event=>setTop(event.target.value)}/></label>
      <label>Bottom caption<input maxLength={110} value={bottom} onChange={event=>setBottom(event.target.value)}/></label>
      <label>Font size<input type="range" min="22" max="100" value={size} onChange={event=>setSize(Number(event.target.value))}/></label>
      <label>Text color<input type="color" value={color} onChange={event=>setColor(event.target.value)}/></label>
      <label>Use your own image<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event=>{
        const file = event.target.files?.[0];
        if (!file) return;
        if (!["image/png","image/jpeg","image/webp","image/gif"].includes(file.type) || file.size > 12*1024*1024) {setError("Choose a PNG, JPEG, WebP or GIF under 12 MB."); return;}
        setError("");setReady(false);setPicture(URL.createObjectURL(file));
      }}/></label>
    </div>
    {error && <p role="alert">{error}</p>}
    <div className={s.actions}><button type="button" disabled={!ready} onClick={download}>Save PNG</button><button type="button" onClick={()=>{setError("");setPicture("/images/pandemonium.webp");}}>Use bar background</button></div>
    <small>Images and captions stay in this browser. Use images you have permission to share.</small>
    </div>
  </div>;
}
