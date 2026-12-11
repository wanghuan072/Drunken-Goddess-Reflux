import { Faq, PageFrame, PageLinks, Panel, SectionNav } from "@/components/content/Content";
import GameplayShot from "@/components/content/GameplayShot";
import Video from "@/components/content/Video";
import { faq, links, videos } from "@/config/site";
import JsonLd from "@/seo/JsonLd";
import MemeMaker from "@/page/info/MemeMaker";
import styles from "@/style/content.module.css";

export const mediaPages = {
  media: ["Drunken Goddess Reflux Trailers, Screenshots & Animations","Watch the reveal and launch trailers, see screenshots from Pandemonium, and find Femme Soule’s GIFs in Digital Artworks."],
  song: ["Drunken Goddess Reflux Song — DEMON’S SHOT","Watch the official music video for Aiobahn +81 and DEMONDICE’s Drunken Goddess Reflux theme."],
  memes: ["Drunken Goddess Reflux Meme Maker","Add captions to the tavern background or your own image and download a PNG. Your image stays in your browser."],
} as const;

export function MediaPage({ page }: { page: keyof typeof mediaPages }) {
  const [title,description] = mediaPages[page];
  const trail: [string,string][] = [["Media","/media"]];
  if (page !== "media") trail.push([page[0].toUpperCase()+page.slice(1),"/media/"+page]);
  return <PageFrame title={title} description={description} trail={trail}>
    {page === "media" && <>
      <SectionNav entries={[["Trailers","#trailers"],["Screenshots","#screenshots"],["Animations","#animations"],["Theme song","#theme-song"],["Meme maker","/media/memes"]]}/>
    </>}
    {page === "song" && <Panel title="DEMON’S SHOT">
      <div className={styles.feature}><Video video={videos.song} watchPage/><div><p>Watch the official music video for the game’s theme. Aiobahn +81 composed, arranged and produced the track, and DEMONDICE wrote the lyrics and performed the vocals.</p><PageLinks entries={[{href:links.streaming,name:"Listen on official music services"},{href:links.soundtrack,name:"Soundtrack on Steam"}]}/></div></div>
      <JsonLd value={{"@type":"VideoObject",name:videos.song.title,description,uploadDate:videos.song.date,thumbnailUrl:["https://i.ytimg.com/vi/"+videos.song.id+"/hqdefault.jpg"],embedUrl:"https://www.youtube-nocookie.com/embed/"+videos.song.id}}/>
    </Panel>}
    {page === "song" && <><Panel title="Yunyun Syndrome collaboration"><p>WHO YOU also added DEMON’S SHOT to Yunyun Syndrome!? Rhythm Psychosis in a free update. The collaboration includes a Femme Soule keyboard avatar.</p></Panel><Panel title="Song FAQ"><Faq questions={[faq[5],["Is the song on the game soundtrack?","Yes. The Steam soundtrack opens with the 4:15 soundtrack version of DEMON’S SHOT."]]}/></Panel></>}
    {page === "media" && <Panel title="Publisher trailers" id="trailers"><div className={styles.split}><Video video={videos.reveal}/><Video video={videos.launch}/></div></Panel>}
    {page === "media" && <Panel title="Gameplay screenshots" id="screenshots"><div className={styles.split}><GameplayShot shot="femme-table"/><GameplayShot shot="bar-mirror"/></div></Panel>}
    {page === "media" && <>
      <Panel title="Femme Soule animations" id="animations"><p>The Steam Digital Artworks pack contains GIF animations. Install the add-on, then open Steam Library → Drunken Goddess Reflux → Manage → Browse local files and look for the Digital Artworks folder. For an official animated preview, play the reveal trailer in the <a href="/media#trailers">trailers section</a>.</p><PageLinks entries={[{href:links.artworks,name:"Official artwork and animation pack"},{href:"/femme-soule#expressions",name:"Femme Soule expression gallery"}]}/></Panel>
      <Panel title="Theme song" id="theme-song"><a href="/media/song">Watch the official DEMON’S SHOT music video and see the credits</a></Panel>
    </>}
    {page === "memes" && <Panel title="Create a meme"><MemeMaker/></Panel>}
    {page !== "memes" && <Panel title="Explore more media"><PageLinks entries={[{href:"/media/song",name:"Theme song"},{href:"/media#animations",name:"GIFs and animations"},{href:"/media#trailers",name:"Official trailers"},{href:"/media/memes",name:"Meme maker"},{href:links.steam,name:"Official screenshot gallery on Steam"}].filter(entry=>entry.href!=="/media/"+page)}/></Panel>}
  </PageFrame>;
}
