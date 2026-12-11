import Image from "next/image";
import { gameplay, shotUrl, type Shot } from "@/config/gameplay-media";
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, ChevronRight, CircleHelp, CirclePlay, Club, Film, Gamepad2, GitFork, Heart, Image as ImageIcon, KeyRound, Play, Skull, Smile, Tag, Trophy, UserRound, Wine, Flame, Dice5, LibraryBig } from "lucide-react";
import { Faq } from "@/components/content/Content";
import { faq, japaneseTitle, links, name, publisher, siteUrl, updates, usSteamPrices, videos } from "@/config/site";
import { endings, guides } from "@/lib/data/catalog";
import JsonLd from "@/seo/JsonLd";
import { pageMetadata } from "@/seo/metadata";
import s from "@/style/page/home.module.css";

const description = "An independent Drunken Goddess Reflux fan site. Learn how to beat Femme Soule, find card effects and track all 11 endings.";
export const metadata = pageMetadata("/", "Drunken Goddess Reflux Fan Site – Cards, Endings & Guides", description);
const wiki = [
  ["Drinks", "Shots and spirits", "drinks", Wine],
  ["Souls", "Unlocks and upgrades", "souls", Flame], ["Deceptions", "Rule changes", "deceptions", Dice5],
  ["Achievements", "Steam checklist", "achievements", Trophy], ["Items", "Keys and fragments", "items", LibraryBig],
  ["Progression", "Player levels and rounds", "progression", KeyRound],
] as const;
const gameplayLinks = [
  ["Gameplay", "Learn the turn order", "/game-info/gameplay", Gamepad2],
  ["Cards", "Check effects and requirements", "/cards", Club],
  ["Card Combinations", "Plan a finishing turn", "/guides/best-cards", Flame],
  ["Ending Routes", "Find all 11 endings", "/endings", GitFork],
] as const;
const stats = [
  [`${usSteamPrices.base} USD`,"US base price",Tag,"/game-info/price"],
  ["Dec 8, 2026","Release date",CalendarDays,"/game-info"],
  ["Steam (PC)","Platform",Gamepad2,"/game-info#platforms"],
  [String(endings.length),"Total endings",Trophy,"/endings"],
] as const;
const videoThumb = (id: string) => "https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";

export default function HomePage() {
  return <>
    <link rel="preload" as="image" href="/images/gameplay/femme-leaning.webp"/>
    <section className={s.hero}>
      <div className={s.heroArt}><Image fill unoptimized loading="eager" fetchPriority="high" sizes="(max-width: 768px) 100vw, 66vw" src={shotUrl("femme-leaning")} alt={gameplay["femme-leaning"][0]}/></div>
      <div className={"container "+s.heroInner}>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>The unofficial wiki &amp; fan hub</p>
          <h1>Drunken Goddess <em>Reflux</em></h1>
          <p className={s.lead}>In Japan it’s called <strong>{japaneseTitle}</strong>. At Femme Soule’s table, the goal is simple: push her to her limit and stay below your own. Look up a card or find the next step to an ending.</p>
          <div className={s.heroActions}>
            <a className={s.primary} href={links.steam}><Gamepad2 size={22}/> Play on Steam <ArrowUpRight size={15}/></a>
            <a className={s.secondary} href="/endings"><GitFork size={21}/> All Endings</a>
            <a className={s.secondary} href="/game-info/gameplay"><BookOpen size={20}/> How to Play</a>
          </div>
          <ul className={s.stats}>{stats.map(([number,label,Icon,href])=><li key={href}><a href={href}><Icon size={26}/><span><strong>{number}</strong><small>{label}</small></span></a></li>)}</ul>
        </div>
      </div>
    </section>

    <div className={"container "+s.dashboard}>
      <div className={s.row} data-ratio="wide">
        <section className={s.panel} aria-labelledby="meet">
          <div className={s.character}>
            <a className={s.characterArt} href="/femme-soule" aria-label="Explore Femme Soule">
              <Image fill sizes="(max-width: 768px) 42vw, 330px" unoptimized src={shotUrl("femme-table")} alt={gameplay["femme-table"][0]}/>
            </a>
            <div><h2 id="meet">Meet Femme Soule</h2><p className={s.role}>The Demon of Drink</p>
              <p>Nanahira voices the demon across the table. See Femme’s portraits and learn what changes when she calls a new rule.</p>
              <a className={s.primary} href="/femme-soule">See her profile <ArrowRight size={17}/></a>
            </div>
          </div>
        </section>
        <section className={`${s.panel} ${s.endingOverview}`} aria-labelledby="glance">
          <div className={s.panelHead}><UserRound/><h2 id="glance">All Endings at a Glance</h2><a href="/endings" className={s.count}>11 Endings</a></div>
          <ul className={s.endings}>
            {([["7","Bad Endings","bad",Skull],["2","True / True? Endings","true",KeyRound],["2","Happy Endings","happy",Heart]] as const).map(([n,label,filter,Icon])=>
              <li key={filter}><a href={"/endings#"+filter}><Icon size={28}/><strong>{n}</strong><small>{label}</small></a></li>)}
          </ul>
        </section>
      </div>

      <div className={s.row}>
        <section className={`${s.panel} ${s.wikiPanel}`} aria-labelledby="wiki">
          <div className={s.panelHead}><BookOpen/><div><h2 id="wiki">Explore the Wiki</h2><p>Look up drinks, souls, rules and progression.</p></div><a href="/wiki">Browse Wiki <ArrowRight size={14}/></a></div>
          <ul className={s.tiles}>{wiki.map(([label,sub,slug,Icon])=><li key={slug}><a href={slug==="items"?"/wiki/progression#items":"/wiki/"+slug}><Icon size={27}/><strong>{label}</strong><small>{sub}</small></a></li>)}</ul>
        </section>
        <section className={`${s.panel} ${s.playPanel}`} aria-labelledby="gameplay">
          <div className={s.panelHead}><Gamepad2/><div><h2 id="gameplay">At the Table</h2></div><a href="/game-info/gameplay">Gameplay <ArrowRight size={14}/></a></div>
          <ul className={s.tiles}>{gameplayLinks.map(([label,sub,href,Icon])=><li key={href}><a href={href}><Icon size={27}/><strong>{label}</strong><small>{sub}</small></a></li>)}</ul>
        </section>
      </div>

      <div className={s.row} data-ratio="even">
        <section className={s.panel} aria-labelledby="guides">
          <div className={s.panelHead}><BookOpen/><div><h2 id="guides">Guides</h2></div><a href="/guides">All Guides <ArrowRight size={14}/></a></div>
          <ul className={s.guideList}>{guides.map(guide=>{
            const shot: Shot = guide.slug==="best-cards" ? "check-card" : "bar-mirror";
            return <li key={guide.slug}><a href={"/guides/"+guide.slug}>
              <div className={s.guideArt}><Image src={shotUrl(shot)} alt="" fill sizes="(max-width: 768px) 86px, 150px" unoptimized/></div><span className={s.guideBody}><span className={s.guideTag}>{guide.type}</span><strong>{guide.name}</strong><small>{guide.description}</small></span><ChevronRight size={18}/>
            </a></li>;
          })}</ul>
        </section>
        <section className={s.panel} aria-labelledby="media">
          <div className={s.panelHead}><CirclePlay/><div><h2 id="media">Music &amp; Media</h2><p>The official theme, trailers and fan creations.</p></div><a href="/media">All Media <ArrowRight size={14}/></a></div>
          <div className={s.music}>
            <a href="/media/song" className={s.musicArt} aria-label="Play DEMON’S SHOT"><Image src={videoThumb(videos.song.id)} alt="Official DEMON’S SHOT music video thumbnail" fill sizes="(max-width:768px) 80vw, 400px" unoptimized/><span><Play size={19} fill="currentColor"/></span></a>
            <div><h3>DEMON’S SHOT</h3><p>Aiobahn +81 feat. DEMONDICE</p><small>Official theme song for<br/>Drunken Goddess Reflux</small><a className={s.primary} href="/media/song"><Play size={14} fill="currentColor"/> Watch Music Video <ArrowUpRight size={14}/></a></div>
          </div>
          <ul className={s.mediaLinks}>{([["Animations","animations",ImageIcon],["Trailers","trailers",Film],["Memes","memes",Smile]] as const).map(([label,slug,Icon])=><li key={slug}><a href={slug==="memes"?"/media/memes":"/media#"+slug}><Icon size={24}/>{label}</a></li>)}</ul>
        </section>
      </div>

      <div className={s.row} data-ratio="game">
        <section className={s.panel} aria-labelledby="about-game">
          <div className={s.panelHead}><Gamepad2/><div><h2 id="about-game">About the Game</h2><p>Release, price, platforms and system requirements.</p></div></div>
          <div className={s.game}>
            <a className={s.gameArt} href={links.steam} aria-label="Drunken Goddess Reflux on Steam"><Image src={shotUrl("triple-rule")} alt="" fill sizes="180px" unoptimized/><strong>Drunken<br/>Goddess <em>Reflux</em></strong></a>
            <dl>{[["Release date","Dec 8, 2026"],["US base price",`${usSteamPrices.base} USD`],["Platform","Windows (Steam)"],["Developer","Alliance Arts, WHO YOU"],["Publisher","Alliance Arts"],["Languages","15 interfaces"],["Genre","Adventure, Casual, Indie"]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <div className={s.gameActions}><a className={s.primary} href={links.steam}>View on Steam <ArrowUpRight size={14}/></a><a className={s.secondary} href="/game-info/price">Price & DLC</a><a className={s.secondary} href="/game-info#platforms">Supported Platforms</a></div>
          </div>
        </section>
        <section className={s.panel} aria-labelledby="faq">
          <div className={s.panelHead}><CircleHelp/><h2 id="faq">Frequently Asked Questions</h2></div><Faq questions={faq}/>
        </section>
      </div>

      <section className={s.panel} aria-labelledby="updates">
        <div className={s.panelHead}><CalendarDays/><h2 id="updates">Latest Updates</h2><a href="/game-info#updates">All Updates <ArrowRight size={14}/></a></div>
        <ul className={s.news}>{updates.slice(0,2).map(event=><li key={event.date}><time dateTime={event.date}>{event.date}</time><a href={"/game-info#update-"+event.date}>{event.title} <ArrowRight size={13}/></a><small>{event.description}</small></li>)}</ul>
        <small className={s.checked}>US Steam price checked {usSteamPrices.checked}. Gameplay screenshots by Alliance Arts / Steam.</small>
      </section>
    </div>
    <JsonLd value={{"@graph":[{"@type":"WebSite","@id":siteUrl+"/#website",name,description,url:siteUrl+"/",inLanguage:"en",publisher:{"@id":publisher["@id"]}},publisher]}}/>
  </>;
}
