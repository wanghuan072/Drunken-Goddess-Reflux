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
const homeQuestionTitles: Readonly<Record<string, string>> = {
  "What is the character’s name in Drunken Goddess Reflux?": "Who is the demon across the table?",
  "How much does Drunken Goddess Reflux cost?": "How much does the game cost?",
  "Is Drunken Goddess Reflux coming to PS5?": "Is the game coming to PS5?",
};
const homeQuestions = [
  ...faq.map(([question, answer]) => [homeQuestionTitles[question] ?? question, answer]),
  ["How can I tell whether the next shot is safe?", "Subtract your current intoxication from your cap and use the displayed ABV after any active rule. At 10/14 you have four points of room, so a 1 is safe while a 5 and a 9 are both too high. A shot worth exactly four reaches the cap. If only one glass is safe, identify it with Check, use a card that skips your drink, or Change the bottles before you Lock In."],
  ["What happens if we both reach our limits?", "The duel is a draw when both meters hit their caps on the same turn. To win, you must remain below yours. To Overkill, you also need Femme to finish at least ten over hers. At a Femme cap of 30, a final 39 wins without Overkill and a final 40 reaches the Overkill threshold."],
  ["Which card should I use first?", "Start with information or a glass adjustment. If you need to leave the strongest glass to Femme, reveal it with Check and use Demon’s Blessing on it before using Double-Fist. Double-Fist moves straight to the pick. Only use it if the two glasses you plan to drink fit under your own cap."],
  ["How do I get the Silver and Golden Keys?", "Win three matches in story Level 1 and check the wall mirror for the Silver Soul. In story Level 2, win another three and return to the mirror for the Golden Soul. Raising your Player LEVEL gives resources for the duel. The keys depend on the story wins and mirror interaction."],
  ["What do I do if Femme has already returned both keys?", "You can try the door while holding the returned keys, or work on the Goddess Fragment for the Level 4 route. If you want the two-key endings, the number of Cursed Souls you carry changes the door result. If you want the third key, use the Goddess Fragment walkthrough before asking to close Hell."],
  ["How much does the DLC change the ending route?", "The base game includes the story endings. The Special Darling Edition groups the base game with the soundtrack and Digital Artworks. Buy the extras for the music or artwork. The in-game key conditions and final-glass choices are part of the base game."],
  ["Does the ending tracker read my Steam save?", "The on-site tracker saves the boxes you tick in this browser. It does not read Steam’s achievements or the game save. Use the spoiler switch when you want to see the names, and mark a route after confirming the outcome in your own game."],
];

export default function HomePage() {
  return <>
    <link rel="preload" as="image" href="/images/gameplay/femme-leaning.webp"/>
    <section className={s.hero}>
      <div className={s.heroArt}><Image width={1600} height={900} unoptimized loading="eager" fetchPriority="high" src={shotUrl("femme-leaning")} alt={gameplay["femme-leaning"][0]}/></div>
      <div className={"container "+s.heroInner}>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>The unofficial wiki &amp; fan hub</p>
          <h1>Drunken Goddess <em>Reflux</em></h1>
          <p className={s.lead}>In <strong>Drunken Goddess Reflux</strong>, you win by pushing Femme Soule to her limit while staying below your own. The same game appears in Japan as <strong>{japaneseTitle}</strong>. Look up a card or find the next step to an ending.</p>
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
              <Image width={1600} height={900} unoptimized src={shotUrl("femme-table")} alt={gameplay["femme-table"][0]}/>
            </a>
            <div><h2 id="meet">Meet Femme Soule</h2><p className={s.role}>The Demon of Drink</p>
              <p>Nanahira voices the demon across the table. See Femme’s portraits and learn what changes when she calls a new rule.</p>
              <a className={s.primary} href="/femme-soule">See her profile <ArrowRight size={17}/></a>
            </div>
          </div>
        </section>
        <section className={`${s.panel} ${s.endingOverview}`} aria-labelledby="glance">
          <div className={s.panelHead}><UserRound/><h2 id="glance">Drunken Goddess Reflux Endings</h2><a href="/endings" className={s.count}>11 Endings</a></div>
          <ul className={s.endings}>
            {([["7","Bad Endings","bad",Skull],["2","True / True? Endings","true",KeyRound],["2","Happy Endings","happy",Heart]] as const).map(([n,label,filter,Icon])=>
              <li key={filter}><a href={"/endings#"+filter}><Icon size={28}/><strong>{n}</strong><small>{label}</small></a></li>)}
          </ul>
        </section>
      </div>

      <div className={s.row}>
        <section className={`${s.panel} ${s.wikiPanel}`} aria-labelledby="wiki">
          <div className={s.panelHead}><BookOpen/><div><h2 id="wiki">Drunken Goddess Reflux Wiki</h2><p>Look up drinks, souls, rules and progression.</p></div><a href="/wiki">Browse Wiki <ArrowRight size={14}/></a></div>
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
              <div className={s.guideArt}><Image src={shotUrl(shot)} alt={gameplay[shot][0]} width={1600} height={900} unoptimized/></div><span className={s.guideBody}><span className={s.guideTag}>{guide.type}</span><strong>{guide.name}</strong><small>{guide.description}</small></span><ChevronRight size={18}/>
            </a></li>;
          })}</ul>
        </section>
        <section className={s.panel} aria-labelledby="media">
          <div className={s.panelHead}><CirclePlay/><div><h2 id="media">Music &amp; Media</h2><p>The official theme, trailers and fan creations.</p></div><a href="/media">All Media <ArrowRight size={14}/></a></div>
          <div className={s.music}>
            <a href="/media/song" className={s.musicArt} aria-label="Play DEMON’S SHOT"><Image src={videoThumb(videos.song.id)} alt="Official DEMON’S SHOT music video thumbnail" width={480} height={360} unoptimized/><span><Play size={19} fill="currentColor"/></span></a>
            <div><h3>DEMON’S SHOT</h3><p>Aiobahn +81 feat. DEMONDICE</p><small>Official theme song for<br/>Drunken Goddess Reflux</small><a className={s.primary} href="/media/song"><Play size={14} fill="currentColor"/> Watch Music Video <ArrowUpRight size={14}/></a></div>
          </div>
          <ul className={s.mediaLinks}>{([["Animations","animations",ImageIcon],["Trailers","trailers",Film],["Memes","memes",Smile]] as const).map(([label,slug,Icon])=><li key={slug}><a href={slug==="memes"?"/media/memes":"/media#"+slug}><Icon size={24}/>{label}</a></li>)}</ul>
        </section>
      </div>

      <section className={s.panel} aria-labelledby="about-game">
        <div className={s.panelHead}><Gamepad2/><div><h2 id="about-game">About the Game</h2><p>Release, price, platforms and system requirements.</p></div></div>
        <div className={s.game}>
          <a className={s.gameArt} href={links.steam} aria-label="Drunken Goddess Reflux on Steam"><Image src={shotUrl("triple-rule")} alt="" width={1600} height={900} unoptimized/><strong>Drunken<br/>Goddess <em>Reflux</em></strong></a>
          <dl>{[["Release date","Dec 8, 2026"],["US base price",`${usSteamPrices.base} USD`],["Platform","Windows (Steam)"],["Developer","Alliance Arts, WHO YOU"],["Publisher","Alliance Arts"],["Languages","15 interfaces"],["Genre","Adventure, Casual, Indie"]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className={s.gameActions}><a className={s.primary} href={links.steam}>View on Steam <ArrowUpRight size={14}/></a><a className={s.secondary} href="/game-info/price">Price & DLC</a><a className={s.secondary} href="/game-info#platforms">Supported Platforms</a></div>
        </div>
      </section>
      <section className={s.panel} aria-labelledby="faq">
        <div className={s.panelHead}><CircleHelp/><h2 id="faq">Frequently Asked Questions</h2></div>
        <div className={s.faqColumns}>
          <Faq questions={homeQuestions.slice(0,7)}/>
          <Faq questions={homeQuestions.slice(7)}/>
        </div>
      </section>

      <section className={s.panel} aria-labelledby="gameplay-overview">
        <div className={s.panelHead}><Gamepad2/><h2 id="gameplay-overview">What to do in your first few showdowns</h2></div>
        <div className={s.showdownNotes}>
          <div>
            <p>Start by reading the three bottles before they are shuffled. A low-value Hellmouth is worth 1 and a base Hellquila is worth 5. Look at your limit and Femme’s limit separately. One glass can be safe for you and too strong for her, or the reverse. If the lineup leaves no safe route, the first bottle Change each turn is free. Once you lock in, you use cards before you pick. Femme picks from what you leave, and then both meters settle.</p>
            <p>After each showdown, check where you wake up. A win sends you back into Pandemonium to look for souls and the next story conversation. A loss with a candle sends you to the restroom, where the mirror and stairs matter to separate routes. The bars on the duel screen reset for a new match. Your Player LEVEL has a different job from story Level: the former affects your limit, starting cards, and candles, while story progress opens new matches, key items, and choices.</p>
          </div>
          <div>
            <p>If you are unsure where to spend your coins, choose a soul for a problem you have had at the table. Greedy Soul I adds the bottle that draws Demon’s Blessing when you drink it. Wrathful Soul I adds the bottle that draws Breakthrough, which can spare you a dangerous shot in a later turn. Lost Souls upgrade the Basic cards together. See the <a href="/wiki/souls">soul unlocks and upgrades</a> before spending on a new bottle or a stronger card.</p>
            <p>When Femme changes a rule, read its effect before picking another glass. Under Double, the five-point Hellquila becomes ten. Under Brain Fog, the card you expected to play may need a higher meter. Find the active change in <a href="/wiki/deceptions">Femme’s rule list</a>. For the third key, switch from trying to win any round to planning a Level 3 Overkill and a later winning match with Pukey Kiss. The <a href="/guides/goddess-fragment">Goddess Fragment walkthrough</a> puts those two matches in order.</p>
          </div>
        </div>
      </section>

      <section className={s.panel} aria-labelledby="updates">
        <div className={s.panelHead}><CalendarDays/><h2 id="updates">Latest Updates</h2><a href="/game-info#updates">All Updates <ArrowRight size={14}/></a></div>
        <ul className={s.news}>{updates.slice(0,2).map(event=><li key={event.date}><time dateTime={event.date}>{event.date}</time><a href={"/game-info#update-"+event.date}>{event.title} <ArrowRight size={13}/></a><small>{event.description}</small></li>)}</ul>
        <small className={s.checked}>US Steam price checked {usSteamPrices.checked}. Gameplay screenshots by Alliance Arts / Steam.</small>
      </section>
    </div>
    <JsonLd value={{"@graph":[
      {"@type":"WebSite","@id":siteUrl+"/#website",name,description,url:siteUrl+"/",inLanguage:"en",publisher:{"@id":publisher["@id"]}},
      publisher,
      {"@type":"VideoGame",name,alternateName:japaneseTitle,gamePlatform:"Steam",datePublished:"2026-12-08"},
    ]}}/>
  </>;
}
