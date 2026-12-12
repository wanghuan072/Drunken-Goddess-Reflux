"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { BookOpen, ChevronDown, Club, Gamepad2, GitFork, House, Layers3, Menu, Search, UserRound, X } from "lucide-react";
import { name, nav } from "@/config/site";
import styles from "@/style/layout.module.css";

const icons: Record<string, typeof House> = {
  "/": House,
  "/femme-soule": UserRound,
  "/endings": GitFork,
  "/cards": Club,
  "/game-info": Gamepad2,
  "/wiki": Layers3,
  "/guides": BookOpen,
};
export type SearchEntry = { href: string; title: string; description: string };

export default function AppHeader({ index }: { index: SearchEntry[] }) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = (terms.length ? index.filter(({title,description}) => terms.every(term => (title+" "+description).toLowerCase().includes(term))) : index.slice(0,8)).slice(0,12);

  return <header className={styles.header}>
    <div className={"container " + styles.headerInner}>
      <a href="/" className={styles.brand}><Image src="/logo.png" alt="" width={256} height={256} unoptimized/><span><strong>{name}</strong><small>Wiki · Fan Hub · Strategy Guides</small></span></a>
      <nav id="main-nav" className={styles.nav} data-open={mobile} aria-label="Main navigation">
        {nav.map(({label,href,children}) => {
          const Icon = icons[href];
          const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
          return <div key={href} className={styles.navGroup} data-active={Boolean(active)}>
            <a href={href} aria-current={pathname === href ? "page" : undefined}><Icon size={17} aria-hidden="true"/>{label}</a>
            {children && <details><summary aria-label={label + " submenu"}><ChevronDown size={15}/></summary>
              <ul>{children.map(([text,target]) => <li key={target}><a href={target} aria-current={pathname===target?"page":undefined}>{text}</a></li>)}</ul>
            </details>}
          </div>;
        })}
      </nav>
      <div className={styles.actions}>
        <button type="button" aria-label="Search the site" onClick={() => {setQuery("");setSearchOpen(true);dialog.current?.showModal();}}><Search size={21}/></button>
        <button type="button" className={styles.mobileButton} aria-label={mobile ? "Close menu" : "Open menu"} aria-controls="main-nav" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile?<X size={22}/>:<Menu size={22}/>}</button>
      </div>
    </div>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="search-heading" onClose={()=>setSearchOpen(false)} onKeyDown={event=>{if (event.key==="Escape" && !event.nativeEvent.isComposing) {event.preventDefault();dialog.current?.close();}}}>
      <div className={styles.dialogTitle}><h2 id="search-heading">Search the fan hub</h2><form method="dialog"><button aria-label="Close search"><X size={19}/></button></form></div>
      <label htmlFor="site-search" className="sr-only">Search pages</label>
      <input id="site-search" type="search" autoFocus value={query} onChange={event=>setQuery(event.target.value)} placeholder="Try Femme Soule, Pukey Kiss or Overkill"/>
      <p aria-live="polite">{terms.length ? (results.length ? "Matching pages" : "No matches. Try a different keyword.") : "Browse popular sections"}</p>
      {searchOpen&&<ul>{results.map(result => <li key={result.href}><a href={result.href}><strong>{result.title}</strong><small>{result.description}</small></a></li>)}</ul>}
    </dialog>
  </header>;
}
