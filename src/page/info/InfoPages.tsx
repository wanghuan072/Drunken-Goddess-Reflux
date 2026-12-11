import { Faq, PageFrame, PageLinks, Panel, SectionNav } from "@/components/content/Content";
import Image from "next/image";
import GameplayShot from "@/components/content/GameplayShot";
import ExpressionGallery from "@/page/info/ExpressionGallery";
import Video from "@/components/content/Video";
import { checked, faq, links, name, updates, videos } from "@/config/site";
import JsonLd from "@/seo/JsonLd";
import styles from "@/style/content.module.css";

const infoTrail: [string,string][] = [["Game Info","/game-info"]];
const overview = "Check the Steam release, supported platforms and minimum PC specs before you play. If the game won’t start, see the launch fixes below.";
const languages = ["English","Simplified Chinese","Japanese","French","Italian","German","Spanish (Spain)","Spanish (Latin America)","Thai","Turkish","Portuguese (Brazil)","Polish","Russian","Traditional Chinese","Korean"];
const femmePortraits = [
  {src:"/images/character/femme-soule-standing-1.webp",alt:"Femme Soule full-body game portrait with a bright, open-eyed expression"},
  {src:"/images/character/femme-soule-standing-2.webp",alt:"Femme Soule full-body game portrait with a relaxed smile"},
];

export function InfoTable({ rows }: { rows: string[][] }) {
  return <table className={styles.table}><tbody>{rows.map(([key,value]) => <tr key={key}><th scope="row">{key}</th><td>{value}</td></tr>)}</tbody></table>;
}

export function CharacterPage() {
  return <PageFrame title="Femme Soule" description="Femme Soule is the demon of drink who faces you across the bar in Drunken Goddess Reflux. Nanahira voices her, and odyk designed and animated her." trail={[["Femme Soule","/femme-soule"]]}>
    <SectionNav entries={[["Profile","#profile"],["Expression gallery","#expressions"],["Reveal trailer","#character-trailer"],["Merch","#merch"]]}/>
    <Panel title="Character profile" id="profile"><div className={styles.characterProfile}>
      <figure className={styles.characterPortraits}>
        {femmePortraits.map(portrait=><a href={portrait.src} key={portrait.src}>
          <Image src={portrait.src} alt={portrait.alt} width={615} height={1440} unoptimized/>
        </a>)}
        <figcaption>Femme Soule’s in-game portraits · Character design by odyk</figcaption>
      </figure>
      <div><p>Femme Soule meets you in Hell’s bar. Her invitation to stay with her sets up a duel in which your soul is at stake.</p><InfoTable rows={[["Japanese name","ファム・スール"],["Role","Demon of Drink"],["Location","Pandemonium"],["Voice","Nanahira"],["Design and animation","odyk"]]}/></div>
    </div></Panel>
    <Panel title="Femme Soule expression gallery" id="expressions"><ExpressionGallery/></Panel>
    <Panel title="Reveal trailer" id="character-trailer"><Video video={videos.reveal}/></Panel>
    <Panel title="Femme at the table"><p>After Femme drinks three glasses, she normally introduces a Deception that can change drink strength or make cards harder to use. Between matches, <strong>One Drink, One Chat</strong> adds 1 starting intoxication to both of you in the next showdown. Count that point when judging an opening glass.</p><a href="/wiki/deceptions">Browse her Deceptions</a></Panel>
    <Panel title="Story and endings"><details><summary>Reveal story spoilers</summary><p>Femme returns both keys after your third Level 3 win. Which choice you make at the stool, and whether you’ve found the third key, determines where the story goes next.</p><a href="/endings">Find the door and final-glass choices</a></details></Panel>
    <Panel title="More about Femme"><PageLinks entries={[{href:"/media/song",name:"DEMON’S SHOT"},{href:"/media#animations",name:"Official GIF pack"},{href:"/game-info/gameplay",name:"Gameplay & Rules"}]}/></Panel>
    <Panel title="Femme Soule plush" id="merch"><p>Look for the Gift FumoFumo plush under the Japanese title PUKEY GODDESS SHOT TRICK. Check the retailer for the current price, order window and estimated shipping date.</p><a href="https://www.amiami.com/eng/detail/?gcode=GOODS-04908619">AmiAmi × Gift product listing</a></Panel>
    <Panel title="Character FAQ"><Faq questions={[faq[1],["Who designed Femme Soule?","odyk is credited for the design and animation."]]}/></Panel>
  </PageFrame>;
}

export function GameInfoPage() {
  return <PageFrame title="Drunken Goddess Reflux Game Info" description={overview} trail={infoTrail}>
    <SectionNav entries={[["Price, DLC & Special","/game-info/price"],["Gameplay","/game-info/gameplay"],["System requirements","#requirements"],["Platforms","#platforms"],["Troubleshooting","#troubleshooting"],["Updates","#updates"]]}/>
    <div className={styles.split}><Panel title="Release and editions"><InfoTable rows={[["Released","December 8, 2026"],["Platform","Windows PC via Steam"],["Developer","Alliance Arts, WHO YOU"],["Publisher","Alliance Arts"],["Genre","Adventure, Casual, Indie"],["Players","Single-player"]]}/><p><a href={links.steam}>View the game on Steam</a> · <a href="/game-info/price">Compare editions</a></p></Panel>
    <Panel title="A showdown in Pandemonium"><GameplayShot shot="femme-table"/></Panel></div>
    <div className={styles.split}><Panel title="Minimum system requirements" id="requirements"><InfoTable rows={[["OS","Windows 10 or 11, 64-bit"],["CPU","Intel Core i5-9400"],["RAM","8 GB"],["GPU","GeForce GTX 1050 Ti, 4 GB"],["Storage","2 GB free"]]}/></Panel>
    <Panel title="Supported languages"><p>Steam lists interface text and subtitles for 15 languages. Japanese is listed with full audio support.</p><ul className={styles.languageList}>{languages.map(language=><li key={language}>{language}</li>)}</ul></Panel></div>
    <Panel title="Platform availability" id="platforms"><InfoTable rows={[["Windows PC","Available on Steam"],["Steam Deck","Steam Deck Verified"],["PS5, Xbox and Nintendo Switch","No announced release"],["Android and iOS","No announced release"]]}/><p>Platform status checked {checked}. If an external controller doesn’t respond on Steam Deck, check the controller order in Quick Access.</p><a href={links.steam}>Check the Steam listing</a></Panel>
    <Panel title="Official community links"><PageLinks entries={[{href:links.discord,name:"WHO YOU official Discord"},{href:links.community,name:"Steam community"},{href:links.social,name:"Femme Soule on X"}]}/></Panel>
    <Panel title="Official game news" id="updates">{updates.map(event=><article key={event.date} id={"update-"+event.date}><h3>{event.title}</h3><time dateTime={event.date}>{event.date}</time><p>{event.description}</p></article>)}<p><a href={links.news}>Browse Steam news and patch notes</a></p></Panel>
    <Panel title="If the game won’t start" id="troubleshooting"><dl><dt><strong>Error 0x11C7 on Windows 11</strong></dt><dd>Check whether Windows Security shows a Smart App Control block. The developer identifies it as one possible cause.</dd><dt><strong>Freeze when picking a glass</strong></dt><dd>If a turn freezes, write down the card you played and the rule in effect. Include your Windows version and PC specs if you report it in the <a href="https://steamcommunity.com/app/4150720/discussions/0/564801369037612369/">Steam bug thread</a>.</dd><dt><strong>Files missing after an update</strong></dt><dd>In Steam, open Properties → Installed Files and <a href="https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB">verify the game files</a>. Check <a href={links.news}>patch notes</a> if the same problem persists.</dd></dl></Panel>
    <Panel title="Mature content"><p>The publisher describes heavy intoxication and vomiting. The game and related materials also contain mature imagery.</p></Panel>
    <Panel title="Game information FAQ"><Faq questions={[faq[0],faq[2],faq[3]]}/></Panel>
    <JsonLd value={{"@type":"VideoGame",name,gamePlatform:"Windows",datePublished:"2026-12-08",genre:["Adventure","Casual","Indie"],publisher:{"@type":"Organization",name:"Alliance Arts"},url:links.steam}}/>
  </PageFrame>;
}

