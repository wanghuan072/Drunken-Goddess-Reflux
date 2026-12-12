import Image from "next/image";
import { cacheLife } from "next/cache";
import { Gamepad2, CirclePlay } from "lucide-react";
import { domain, fanSiteNotice, name, links, nav, legal } from "@/config/site";
import styles from "@/style/layout.module.css";

async function CopyrightNotice() {
  "use cache";
  cacheLife("days");
  return <div><p>Copyright © {new Date().getUTCFullYear()} {domain}. All rights reserved.</p><p>{fanSiteNotice}</p></div>;
}

export default function AppFooter() {
  return <footer className={styles.footer}>
    <div className={"container " + styles.footerTop}>
      <a href="/" className={styles.brand}><Image src="/logo.png" alt="" width={256} height={256} unoptimized/><span><strong>{name}</strong><small>Wiki · Fan Hub · Strategy Guides</small></span></a>
      <nav aria-label="Footer navigation">{nav.map(item=><a key={item.href} href={item.href}>{item.label}</a>)}<a href="/media">Media</a></nav>
      <div className={styles.socials}>
        <a href={links.discord} aria-label="WHO YOU on Discord"><Gamepad2 size={20}/></a>
        <a href="https://www.youtube.com/watch?v=ObeBlUXIzqM" aria-label="Official launch trailer"><CirclePlay size={21}/></a>
        <a href={links.social} aria-label="Femme Soule on X">𝕏</a>
        <a href={links.steam}>Steam</a>
      </div>
    </div>
    <div className={"container "+styles.footerLegal}>
      <nav aria-label="Legal"><strong>Legal</strong>{legal.map(([label,href])=><a href={href} key={href}>{label}</a>)}</nav>
      <CopyrightNotice/>
    </div>
  </footer>;
}


