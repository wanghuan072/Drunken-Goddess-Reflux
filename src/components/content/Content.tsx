import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { siteUrl } from "@/config/site";
import JsonLd from "@/seo/JsonLd";
import styles from "@/style/content.module.css";

export function PageFrame({ title, description, trail, children }: { title: string; description: string; trail: [string, string][]; children: ReactNode }) {
  const crumbs = [["Home", "/"], ...trail] as [string, string][];
  return <div className={styles.page}>
    <section className={styles.masthead} data-area={trail[0]?.[1]} data-page={trail.at(-1)?.[1]}>
      <div className={"container " + styles.mastheadInner}>
        <nav aria-label="Breadcrumb" className={styles.crumbs}>{crumbs.map(([label, href], index) =>
          <span key={href}>{index === crumbs.length - 1 ? <span aria-current="page">{label}</span> : <><a href={href}>{label}</a><ChevronRight size={13}/></>}</span>
        )}</nav>
        <h1>{title}</h1><p>{description}</p>
      </div>
    </section>
    <div className={"container " + styles.body}>{children}</div>
    {trail.at(-1)?.[1]!=="/404"&&<JsonLd value={{"@type":"BreadcrumbList",itemListElement:crumbs.map(([label,href],i)=>({"@type":"ListItem",position:i+1,name:label,item:new URL(href,siteUrl).href}))}}/>}
  </div>;
}

export function Panel({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return <section className={styles.panel} id={id}><h2>{title}</h2><div>{children}</div></section>;
}

export function PageLinks({ entries }: { entries: { href: string; name: string; description?: string; image?: string }[] }) {
  return <ul className={styles.links}>{entries.map(({href,name,description,image}) =>
    <li key={href}><a href={href} className={image?styles.illustratedLink:undefined}>
      {image&&<span className={styles.linkArtwork} style={{backgroundImage:`url("${image}")`}} aria-hidden="true"/>}
      <span className={styles.linkText}><strong>{name}</strong>{description && <small>{description}</small>}</span>
      <span className={styles.linkArrow}><ArrowRight size={17} aria-hidden="true"/></span>
    </a></li>
  )}</ul>;
}

export function SectionNav({ entries }: { entries: [string, string][] }) {
  return <nav aria-label="On this page" className={styles.sectionNav}>
    {entries.map(([label,href])=><a key={href} href={href}>{label}</a>)}
  </nav>;
}

export function Faq({ questions }: { questions: string[][] }) {
  return <div className={styles.faq}>{questions.map(([question, answer]) =>
    <details key={question}><summary>{question}</summary><p>{answer}</p></details>
  )}</div>;
}

const verificationNotes: Record<string, string> = {
  reported: "Community-reported details.",
  unverified: "The exact trigger still needs in-game testing.",
};

export function VerificationNote({ status }: { status: string }) {
  const note = verificationNotes[status];
  return note ? <small className={styles.verificationNote}>{note}</small> : null;
}

