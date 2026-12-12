import { Faq, PageFrame, PageLinks, Panel, SectionNav } from "@/components/content/Content";
import Image from "next/image";
import GameplayShot from "@/components/content/GameplayShot";
import ExpressionGallery from "@/page/info/ExpressionGallery";
import Video from "@/components/content/Video";
import { checked, faq, japaneseTitle, links, name, updates, videos } from "@/config/site";
import JsonLd from "@/seo/JsonLd";
import styles from "@/style/content.module.css";

const infoTrail: [string,string][] = [["Game Info","/game-info"]];
const overview = "This Drunken Goddess Reflux game info page covers the Steam release, Japanese title, supported platforms, and minimum PC specs. For launch problems, see the fixes below.";
const languages = ["English","Simplified Chinese","Japanese","French","Italian","German","Spanish (Spain)","Spanish (Latin America)","Thai","Turkish","Portuguese (Brazil)","Polish","Russian","Traditional Chinese","Korean"];
const femmePortraits = [
  {src:"/images/character/femme-soule-standing-1.webp",alt:"Femme Soule full-body game portrait with a bright, open-eyed expression"},
  {src:"/images/character/femme-soule-standing-2.webp",alt:"Femme Soule full-body game portrait with a relaxed smile"},
];

export function InfoTable({ rows }: { rows: string[][] }) {
  return <table className={styles.table}><tbody>{rows.map(([key,value]) => <tr key={key}><th scope="row">{key}</th><td>{value}</td></tr>)}</tbody></table>;
}

export function CharacterPage() {
  return <PageFrame title="Femme Soule: The Demon of Drink" description="Femme Soule is the demon of drink who faces you across the bar in Drunken Goddess Reflux. Nanahira voices her, and odyk designed and animated her." trail={[["Femme Soule","/femme-soule"]]}>
    <SectionNav entries={[["Profile","#profile"],["Expression gallery","#expressions"],["Reveal trailer","#character-trailer"],["Merch","#merch"]]}/>
    <Panel title="Femme Soule character profile" id="profile"><div className={styles.characterProfile}>
      <figure className={styles.characterPortraits}>
        {femmePortraits.map(portrait=><a href={portrait.src} key={portrait.src}>
          <Image src={portrait.src} alt={portrait.alt} width={615} height={1440} unoptimized/>
        </a>)}
        <figcaption>Femme Soule’s in-game portraits · Character design by odyk</figcaption>
      </figure>
      <div><p>Femme Soule meets you in Hell’s bar. Her invitation to stay with her sets up a duel in which your soul is at stake.</p><InfoTable rows={[["Japanese name","ファム・スール"],["Role","Demon of Drink"],["Location","Pandemonium"],["Voice","Nanahira"],["Design and animation","odyk"]]}/></div>
    </div>
      <p>Pandemonium is the bar where the game’s conversations and drinking duels meet. Femme treats you as her darling from the start. Her invitation sounds affectionate while she is proposing a contest in which the loser can give up a soul. You encounter her both over the glasses and in quieter exchanges around the bar. The tone of the scene changes with what just happened at the table and which choices are open at the stool.</p>
      <h3>Her name in English and Japanese</h3>
      <p>The English Steam listing calls her Femme Soule. The Japanese listing for the same game prints <span lang="ja">ファム・スール</span>. The middle dot separates the two parts, and the long vowel mark in スール carries the vowel through the name. Search either spelling to find the character, and use <a href="/game-info#japanese-title">the Japanese and English game titles</a> when you need to identify the release or look up Japanese-labeled merchandise.</p>
      <h3>Voice, design and animation</h3>
      <p>Nanahira is credited as the voice, written <span lang="ja">ななひら</span> on the Japanese store page. Steam lists Japanese full audio. The English interface and subtitles can be selected while the spoken performance remains Japanese. If you are comparing a Japanese clip with an English guide, the game’s on-screen rule name and displayed numbers are more reliable identifiers than an approximate translation of a line.</p>
      <p>odyk is credited for art direction, character design, and animation. The portraits above show two of Femme’s standing expressions. The <a href="#expressions">expression gallery</a> shows gameplay frames, which you can enlarge to compare her reactions in different scenes. Bottle and card design has its own credit, amebiyori. The official theme has another set of credits. Aiobahn +81 composed and arranged the music, and DEMONDICE supplied the lyrics and vocals for <a href="/media/song">DEMON’S SHOT</a>.</p>
    </Panel>
    <Panel title="Femme Soule expression gallery" id="expressions"><ExpressionGallery/></Panel>
    <Panel title="Reveal trailer" id="character-trailer"><Video video={videos.reveal}/></Panel>
    <Panel title="Femme Soule at the table"><p>After Femme drinks three glasses, she normally introduces a Deception that can change drink strength or make cards harder to use. Between matches, <strong>One Drink, One Chat</strong> adds 1 starting intoxication to both of you in the next showdown. Count that point when judging an opening glass.</p>
      <p>The toast and the rule prompt have different jobs. At the toast, you’ve already chosen a cup and the next thing to watch is how the two meters move. When she interrupts to propose a Deception, stop and read the rule names before Accept. Her voice accompanies the change, but the prompt gives the action you can take and the price if you want a different rule. Two rules can appear together in later stages. Count glasses Femme actually drinks if you are trying to anticipate the next prompt.</p>
      <p>Her bar pose and expression belong to the scene. For the next pick, use the accepted rule and read both meters. Under Double, a five-point drink is worth ten. If you’re at 13/22 after the change, that drink hits or exceeds your cap even though the same bottle looked safe a turn earlier. Under Brain Fog, check whether the number printed on your card still lets you use it. If you need an exact finish, Last Call requires Overkill. A shot that just reaches Femme’s limit can send her back to six below the limit.</p>
      <p>Reaching Femme’s cap while staying below your own wins an ordinary turn. A simultaneous cap is a draw. Ten points over her cap is an Overkill when you survive. The distinction matters once you want to visit her room. Suppose she is at 72/78, you are at 10/20, and the three glasses are 1, 5 and 9. You can take the 1 and win if she takes the 9, but you need 16 from her side to cause Overkill. Boosting the 9 to 18 and leaving it for her makes that difference. See <a href="/guides/best-cards#overkill">the Overkill card combinations</a> for the order of play.</p>
      <a href="/wiki/deceptions">Femme’s Deceptions and their effects</a>
    </Panel>
    <Panel title="Femme Soule and the story endings"><details><summary>Reveal story spoilers</summary>
      <p>Femme returns both keys after your third Level 3 win. Which choice you make at the stool, and whether you’ve found the third key, determines where the story goes next.</p>
      <p>The stool, room door, and exploration mirrors do different things. The stool is where you ask Femme about opening or closing the door. The wall mirror is where you claim the Silver and Golden Souls after the wins in their respective story levels. After a loss with a candle, the restroom mirror can offer Cursed Souls. These change the branch for the two-key door. Having all three matters for Cocytus, while trying the door before completing the set can take you to Riveder Le Stelle.</p>
      <p>Her room opens after an Overkill in story Level 3 or later. The room visit is part of the path to Lustful Soul I. During a room visit, look at the painting while you have control if you are following Pandora’s Box. Later, match it with the paintings in the restroom and next to the armor. Repeated room visits can instead take you toward Lussuria, so check the painting when the opportunity is available.</p>
      <p>For the third key, drink Asmoretto yourself after opening its bottle through Lustful Soul I. Win a duel where you play Pukey Kiss and pick up the Goddess Fragment. Returning to Femme’s stool with the fragment opens the decision that can start Level 4. Three Level 4 wins bring you to the two final glasses. Closing Hell leads to Goddess Regained. Choosing to keep toasting leads to Paradise Lost and unlocks 99 Showdowns in Hell.</p>
      <a href="/endings">Find the door and final-glass choices</a>
    </details></Panel>
    <Panel title="More about Femme"><PageLinks entries={[{href:"/media/song",name:"DEMON’S SHOT"},{href:"/media#animations",name:"Official GIF pack"},{href:"/game-info/gameplay",name:"Gameplay & Rules"}]}/></Panel>
    <Panel title="Femme Soule plush" id="merch"><p>Look for the Gift FumoFumo plush under the Japanese title PUKEY GODDESS SHOT TRICK. Check the retailer for the current price, order window and estimated shipping date.</p><a href="https://www.amiami.com/eng/detail/?gcode=GOODS-04908619">AmiAmi × Gift product listing</a></Panel>
    <Panel title="Femme Soule FAQ"><Faq questions={[faq[1],["Who designed Femme Soule?","odyk is credited for the design and animation."],["Do the two images above show different characters?","Both are in-game standing portraits of Femme Soule. The open-eyed and relaxed expressions are variants of the same character."],["What starts the next story conversation?","Check the current story level, wins, and key items. A higher Player LEVEL changes your resources at the table. The key and door conversations follow story progress."],["Can you get into Femme’s room by winning a normal duel?","The room route requires an Overkill from story Level 3 onward. Aim to finish at least ten points above her cap while staying below yours. After the result, check her room during exploration."]]}/></Panel>
  </PageFrame>;
}

export function GameInfoPage() {
  return <PageFrame title="Drunken Goddess Reflux Game Info" description={overview} trail={infoTrail}>
    <SectionNav entries={[["Price, DLC & Special","/game-info/price"],["Gameplay","/game-info/gameplay"],["Japanese title","#japanese-title"],["System requirements","#requirements"],["Platforms","#platforms"],["Troubleshooting","#troubleshooting"],["Updates","#updates"]]}/>
    <div className={styles.split}><Panel title="Release and editions"><InfoTable rows={[["Released","December 8, 2026"],["Platform","Windows PC via Steam"],["Developer","Alliance Arts, WHO YOU"],["Publisher","Alliance Arts"],["Genre","Adventure, Casual, Indie"],["Players","Single-player"]]}/><p><a href={links.steam}>View the game on Steam</a> · <a href="/game-info/price">Compare editions</a></p></Panel>
    <Panel title="A showdown in Pandemonium"><GameplayShot shot="femme-table"/></Panel></div>
    <Panel title="Drunken Goddess Reflux Game Info: the Japanese title" id="japanese-title">
      <p><strong>{japaneseTitle}</strong> and <strong>Drunken Goddess Reflux</strong> are two titles for the same Windows game. The Japanese Steam listing uses the first title, while the English listing uses the second. Both identify Steam app <strong>4150720</strong> and list the December 8, 2026 release. The developer credits are Alliance Arts and WHO YOU, and Alliance Arts is the publisher in both languages.</p>
      <InfoTable rows={[["English store title","Drunken Goddess Reflux"],["Japanese store title",japaneseTitle],["Katakana reading","ピューキー・ゴッデス・ショット・トリック"],["Approximate English pronunciation","PYOO-kee GOD-iss shot trick"],["Steam identifier","4150720"]]}/>
      <p>The title on Japanese Steam is written in Roman letters. The katakana above is a pronunciation aid for the same title, rather than the name of another product. Search the English name to find English guides and use the Japanese store title to recognize Japanese listings. If two pages have different titles and the same app ID, they point to the same base game. Soundtrack and Digital Artworks have separate listings, so make sure you are on the base game when checking the platform requirements.</p>
      <p>Store title and audio language are separate. Steam lists Japanese full audio and English interface text and subtitles. Fifteen languages are listed for the interface and subtitles. If you play with English text, look for the English card name above its requirement. A Japanese clip may show a different card label while using the same portrait, glass layout, and intoxication meter. For the host’s two spellings, see <a href="/femme-soule#profile">Femme Soule’s profile and voice credits</a>.</p>
    </Panel>
    <div className={styles.split}><Panel title="Minimum system requirements" id="requirements"><InfoTable rows={[["OS","Windows 10 or 11, 64-bit"],["CPU","Intel Core i5-9400"],["RAM","8 GB"],["GPU","GeForce GTX 1050 Ti, 4 GB"],["Storage","2 GB free"]]}/></Panel>
    <Panel title="Supported languages"><p>Steam lists interface text and subtitles for 15 languages. Japanese is listed with full audio support.</p><ul className={styles.languageList}>{languages.map(language=><li key={language}>{language}</li>)}</ul></Panel></div>
    <Panel title="Platform availability" id="platforms"><InfoTable rows={[["Windows PC","Available on Steam"],["Steam Deck","Steam Deck Verified"],["PS5, Xbox and Nintendo Switch","No announced release"],["Android and iOS","No announced release"]]}/><p>Platform status checked {checked}. If an external controller doesn’t respond on Steam Deck, check the controller order in Quick Access.</p><a href={links.steam}>Check the Steam listing</a></Panel>
    <Panel title="Before installing Drunken Goddess Reflux">
      <p>Compare your PC against the minimum specification as a whole. A matching GPU still leaves the CPU, system memory, 64-bit Windows requirement, and available storage to check. Steam lists a GeForce GTX 1050 Ti with 4 GB of graphics memory and 8 GB of system RAM, which are separate measurements. The 2 GB figure is available storage on the drive where Steam installs the game. The published recommended row lists 64-bit Windows 10 or 11 and gives no higher CPU or GPU target.</p>
      <p>Steam labels the game single-player and lists Achievements, Cloud, and Family Sharing. The shot-glass duel is against Femme Soule, so a multiplayer lobby is not part of starting a showdown. The achievement catalogue is on the <a href="/wiki/achievements">Steam achievements checklist</a>. Progress on that checklist is stored in your browser, so checking a box there does not mark an achievement in Steam. If you are troubleshooting a Steam unlock, compare the requirement with the event in the game before using the site checklist.</p>
      <p>The base game has the story, its endings, and the postgame route. If you are shopping for a specific extra, compare <a href="/game-info/price">the base game, soundtrack, and Digital Artworks</a> first. The Special Darling Edition is the bundle containing those three items. Check the live store price in your own currency and the displayed bundle contents before you purchase. The US figures on our price page are a dated snapshot.</p>
      <p>Once the game starts, the basic sequence is bottle lineup, Lock In or Change, card preparation, pick, and settlement. If you are unsure whether an issue is a bug, check the rule name at the table and whether the card says it goes directly to glass selection. That message can explain why the rest of your hand becomes unavailable. A screenshot that shows the rule, highlighted card, and both meters gives more context than an error description alone.</p>
      <h3>Use the right page for a release, patch, or local-file issue</h3>
      <p>If two articles give different advice, compare the date and platform before applying a workaround. The closed playtest was an earlier event. The December 8 Steam launch is the point to use for the standard Windows release. The news section summarizes that distinction, while the patch notes cover changes since launch. If a specific installation is missing a file, check the app ID first and use the file verification steps below on the base game.</p>
      <p>The artwork DLC and soundtrack can appear alongside the main title in Steam. The artwork files have their own instructions under <a href="/game-info/price#digital-extras">Digital Artworks and soundtrack files</a>. An absent GIF in the base game folder is different from a missing game file. Check whether the artwork pack is installed before verifying the game for a media-file issue.</p>
      <p>Steam’s language table separates interface text, full audio, and subtitles. Match all three columns to what you need before buying. An interface checkmark alone does not indicate dubbed dialogue.</p>
    </Panel>
    <Panel title="Official community links"><PageLinks entries={[{href:links.discord,name:"WHO YOU official Discord"},{href:links.community,name:"Steam community"},{href:links.social,name:"Femme Soule on X"}]}/></Panel>
    <Panel title="Official game news" id="updates">{updates.map(event=><article key={event.date} id={"update-"+event.date}><h3>{event.title}</h3><time dateTime={event.date}>{event.date}</time><p>{event.description}</p></article>)}<p><a href={links.news}>Browse Steam news and patch notes</a></p></Panel>
    <Panel title="If the game won’t start" id="troubleshooting"><dl><dt><strong>Error 0x11C7 on Windows 11</strong></dt><dd>Check whether Windows Security shows a Smart App Control block. The developer identifies it as one possible cause.</dd><dt><strong>Freeze when picking a glass</strong></dt><dd>If a turn freezes, write down the card you played and the rule in effect. Include your Windows version and PC specs if you report it in the <a href="https://steamcommunity.com/app/4150720/discussions/0/564801369037612369/">Steam bug thread</a>.</dd><dt><strong>Files missing after an update</strong></dt><dd>In Steam, open Properties → Installed Files and <a href="https://help.steampowered.com/en/faqs/view/0C48-FCBD-DA71-93EB">verify the game files</a>. Check <a href={links.news}>patch notes</a> if the same problem persists.</dd></dl></Panel>
    <Panel title="Mature content"><p>The publisher describes heavy intoxication and vomiting. The game and related materials also contain mature imagery.</p></Panel>
    <Panel title="Game information FAQ"><Faq questions={[faq[0],faq[2],faq[3]]}/></Panel>
    <JsonLd value={{"@type":"VideoGame",name,gamePlatform:"Windows",datePublished:"2026-12-08",genre:["Adventure","Casual","Indie"],publisher:{"@type":"Organization",name:"Alliance Arts"},url:links.steam}}/>
  </PageFrame>;
}

