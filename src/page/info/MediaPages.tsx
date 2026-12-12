import { Faq, PageFrame, PageLinks, Panel, SectionNav } from "@/components/content/Content";
import GameplayShot from "@/components/content/GameplayShot";
import Video from "@/components/content/Video";
import { faq, links, videos } from "@/config/site";
import JsonLd from "@/seo/JsonLd";
import MemeMaker from "@/page/info/MemeMaker";
import styles from "@/style/content.module.css";

export const mediaPages = {
  media: ["Drunken Goddess Reflux Trailers, Screenshots & Animations","Watch the Drunken Goddess Reflux trailers, see screenshots from Pandemonium, and find Femme Soule’s GIFs in Digital Artworks."],
  song: ["Drunken Goddess Reflux Song — DEMON’S SHOT","DEMON’S SHOT is the Drunken Goddess Reflux song by Aiobahn +81 and DEMONDICE. Watch the official video and see how the track is credited."],
  memes: ["Drunken Goddess Reflux Meme Maker","Use the Drunken Goddess Reflux Meme Maker to caption the tavern background or your own image and save a PNG. Your image stays in your browser."],
} as const;

const soundtrackSelection = [
  ["DEMON’S SHOT","4:15"],["PANDEMONIUM","2:00"],["WELCOME SHOT","1:36"],
  ["BLACK MASS","1:29"],["DELIRIUM","1:22"],["CONFESSION","2:21"],["DAMNATION","2:19"],
];

export function MediaPage({ page }: { page: keyof typeof mediaPages }) {
  const [title,description] = mediaPages[page];
  const trail: [string,string][] = [["Media","/media"]];
  if (page !== "media") trail.push([page[0].toUpperCase()+page.slice(1),"/media/"+page]);
  return <PageFrame title={title} description={description} trail={trail}>
    {page === "media" && <>
      <SectionNav entries={[["Trailers","#trailers"],["Screenshots","#screenshots"],["Animations","#animations"],["Theme song","#theme-song"],["Meme maker","/media/memes"]]}/>
    </>}
    {page === "song" && <Panel title="Drunken Goddess Reflux Song: DEMON’S SHOT">
      <div className={styles.feature}><Video video={videos.song} watchPage/><div><p>Watch the official music video for the game’s theme. Aiobahn +81 composed, arranged and produced the track, and DEMONDICE wrote the lyrics and performed the vocals.</p><PageLinks entries={[{href:links.streaming,name:"Listen on official music services"},{href:links.soundtrack,name:"Soundtrack on Steam"}]}/></div></div>
      <JsonLd value={{"@type":"VideoObject",name:videos.song.title,description:"Watch the official music video for Aiobahn +81 and DEMONDICE’s Drunken Goddess Reflux theme.",uploadDate:videos.song.date,thumbnailUrl:["https://i.ytimg.com/vi/"+videos.song.id+"/hqdefault.jpg"],embedUrl:"https://www.youtube-nocookie.com/embed/"+videos.song.id}}/>
    </Panel>}
    {page === "song" && <Panel title="Theme song credits and soundtrack tracks">
      <p>Steam credits Aiobahn +81 with composing and arranging DEMON’S SHOT and credits DEMONDICE with lyrics and vocals. The full game credits list Aiobahn +81 for the theme song and background music. When you are looking for the singer in the game’s voice credits, Nanahira is the voice of Femme Soule. Those are two separate performance credits.</p>
      <p>The downloadable soundtrack’s first track is DEMON’S SHOT at 4:15. Other named tracks on Steam include PANDEMONIUM and WELCOME SHOT. If you are trying to find a particular piece from the game, check the soundtrack listing by track title rather than expecting the music video to include the rest of the score.</p>
      <table className={styles.table}><thead><tr><th scope="col">Selected soundtrack track</th><th scope="col">Steam duration</th></tr></thead><tbody>
        {soundtrackSelection.map(([name,duration])=><tr key={name}><th scope="row">{name}</th><td>{duration}</td></tr>)}
      </tbody></table>
      <p>The track listing is separate from the base app. If you want the playable game and its soundtrack together, check the three included items in the Special Darling Edition. If you want the music alone, follow the soundtrack listing. If you want Femme’s portraits and GIFs, see <a href="/media#animations">the Digital Artworks animation section</a> for the separate pack.</p>
    </Panel>}
    {page === "song" && <Panel title="Find the version of DEMON’S SHOT you’re looking for">
      <h3>Music video, streaming release, or Steam track</h3>
      <p>Use the video player on this page for the official visual release. Its title is DEMON’S SHOT, and the byline identifies Aiobahn +81 and DEMONDICE. The song appeared before the game’s December 8, 2026 Steam launch. The Steam soundtrack listing arrived with the game and names its opening track DEMON’S SHOT as well. When you compare track length, use the 4:15 listed for the soundtrack entry rather than taking the music video’s running time as the audio track length.</p>
      <p>The listening link leads to the official music-service page, while Steam sells the game soundtrack as a separate product. If you are using a Steam library to locate the title, distinguish the base app 4150720 from soundtrack app 5614660. The soundtrack listing explicitly describes the purchase as additional music content without the playable base game. If you already own the game, <a href="/game-info/price">compare the soundtrack and Special Darling Edition on the price page</a> before buying anything else.</p>
      <h3>Find the credits without mixing up the two performers</h3>
      <p>DEMONDICE is credited for the singing and the lyrics of DEMON’S SHOT. Aiobahn +81 is credited with composition and arrangement. The performer of Femme Soule’s spoken dialogue is Nanahira. When you are trying to identify the voice in a clip, first check if the clip contains the music video or an exchange at the table. The title screen, promotional video, or an edited clip may put the song alongside character art, but the soundtrack and dialogue have separate credit lines.</p>
      <p>Look at the soundtrack’s own credit block for the music release. For the game’s visual credits, see <a href="/femme-soule#profile">Femme Soule’s voice, design and animation credits</a>. Character design and animation are credited to odyk. The art credits explain the portraits and game screenshots, while the two music credits identify the people behind the theme.</p>
      <h3>Look for the music when the game uses its Japanese title</h3>
      <p>PUKEY GODDESS SHOT TRICK is the Japanese storefront title for Drunken Goddess Reflux. The name attached to a soundtrack listing can therefore look different when the store is in Japanese. The game ID and the track title distinguish the same release. If a Japanese video uses the short form of the game title, look for DEMON’S SHOT and the two music credits to tell whether the clip points to this theme.</p>
      <p>If you are checking the rhythm-game collaboration, look for DEMON’S SHOT in Yunyun Syndrome!? Rhythm Psychosis. The free update noted below included a Femme Soule keyboard avatar. That is a separate place to find the song. It does not add an item or ending route to Drunken Goddess Reflux. This page keeps the official video, Steam soundtrack, and that collaboration distinguishable so you can go to the version you wanted.</p>
      <h3>Pick out a track from the wider soundtrack</h3>
      <p>Steam’s table puts PANDEMONIUM at track 2 and 2:00, WELCOME SHOT at track 3 and 1:36, and BLACK MASS at track 5 and 1:29. The selected table above also gives the lengths of later tracks. If a fan video uses a different cue, compare the names in the soundtrack listing before calling it the main theme. The full listing includes background pieces as well as the opening track.</p>
      <h3>Read the Steam track list by number and duration</h3>
      <p>The soundtrack’s Steam description calls it a 21-track release, while the numbered table lists 22 entries. The numbered durations add to 38 minutes and 38 seconds, including the 4:15 opening song. Use the listed track name and number when looking for a particular cue, since the description and table report different counts. The total here is the sum of those displayed times.</p>
      <p>A few cues have the same running time. Tracks 8, 9 and 10 each show 1:44, so time alone cannot identify them. The table has DELIRIUM at number 6, BACCHANAL at number 7, and DAMNATION at number 22. Steam also uses Delirium as the name of an achievement for entering story Level 4. If you’re searching for that unlock instead of the track, use the <a href="/wiki/achievements#trophy-34">Delirium achievement condition</a>.</p>
      <p>The remaining 21 numbered tracks add to 34:23 when the first song is excluded. If you only want DEMON’S SHOT, follow the music-service link for the single track. For the background score, use the soundtrack listing.</p>
      <h3>Release and listening details</h3>
      <dl>
        <div><dt><strong>When did the official video appear?</strong></dt><dd>The video credit on this page dates it to September 29, 2026. The soundtrack’s storefront gives December 8, 2026. These dates identify different releases even though they share the same song.</dd></div>
        <div><dt><strong>Which Steam item gives me the entire track list?</strong></dt><dd>The standalone SOUNDTRACK listing contains the music. The Special Darling Edition includes it alongside the game and artwork. Digital Artworks has its own materials and does not stand in for the soundtrack.</dd></div>
        <div><dt><strong>Where are the reveal and launch videos?</strong></dt><dd>The trailers are grouped separately on the <a href="/media#trailers">official trailer page section</a>. Go there to see the game announcement and launch footage. Stay here for the music video and the song’s separate composition, arrangement, lyric and vocal credits.</dd></div>
      </dl>
    </Panel>}
    {page === "song" && <><Panel title="Yunyun Syndrome collaboration"><p>WHO YOU also added DEMON’S SHOT to Yunyun Syndrome!? Rhythm Psychosis in a free update. The collaboration includes a Femme Soule keyboard avatar.</p></Panel><Panel title="Song FAQ"><Faq questions={[faq[5],["Is the song on the game soundtrack?","Yes. The Steam soundtrack opens with the 4:15 soundtrack version of DEMON’S SHOT."]]}/></Panel></>}
    {page === "media" && <Panel title="Drunken Goddess Reflux Trailers from Alliance Arts" id="trailers">
      <div className={styles.split}><Video video={videos.reveal}/><Video video={videos.launch}/></div>
      <p>The reveal trailer dates to April 25, 2026. The launch trailer is dated December 8, 2026, the same day as the Windows Steam release. When looking up a card or rule from a video, check what the current game shows in your hand. The <a href="/cards">card effects and requirements</a> give you a way to compare the card name and its rank without guessing from a short clip.</p>
    </Panel>}
    {page === "media" && <Panel title="Gameplay screenshots" id="screenshots">
      <div className={styles.split}><GameplayShot shot="femme-table"/><GameplayShot shot="bar-mirror"/></div>
      <p>The table screenshot shows the duel interface. Look for Femme’s meter and your own meter before comparing the two sides. The mirror screenshot is from the exploration phase. A key can appear at the wall mirror after the third win of story Level 1 or 2. Looking at a room or prop in a screenshot cannot show whether you have met the win or item requirement in your own save.</p>
    </Panel>}
    {page === "media" && <Panel title="A visual walkthrough of Pandemonium">
      <div className={styles.split}><GameplayShot shot="challenge-bonus"/><GameplayShot shot="triple-rule"/></div>
      <h3>Read a promotional screenshot in the right phase of a turn</h3>
      <p>The Challenge Bonus screen shows which bottles are on offer before the cups are shuffled. The list of strengths belongs to the set as a whole. Once the shot glasses are on the table, their positions may be hidden. When you are watching a video and the strongest bottle sits on the left, do not assume the left cup will still hold that drink after Lock In. Use <a href="/cards/check">the Check card</a> during preparation when the glass position matters.</p>
      <p>The image with Triple shows a Deception prompt. Read the name on that prompt to see why normal values no longer fit. A base 1 becomes 3, and a base 5 becomes 15. If a guide demonstrates a different number in a similar-looking clip, check the rule banner and how far into the game the recording has progressed. A cup with the same illustration may contain a different bottle, and a familiar bottle may show a different strength under the current rule.</p>
      <p>The bar mirror image is from the exploration phase rather than the bottle or card screen. A character conversation at the stool starts a new match or story decision. A mirror pickup happens when you walk around. After the third win in an early story level, look for the Silver Soul or Golden Soul at the wall mirror. The return to the bar after a win and the visit to the restroom after a qualifying loss have different triggers and mirrors.</p>
      <div className={styles.split}><GameplayShot shot="check-card"/><GameplayShot shot="stairs"/></div>
      <h3>Identify which card or ending appears in a clip</h3>
      <p>The Check screenshot shows the selected card before its glass reveal. Watch how the phase changes when a card calls for immediate glass selection. If a longer recording shows a rapid chain of cards, the safer way to identify it is to read each highlighted title and the required intoxication at the bottom. For a video with Japanese text, pair the in-game art with the English card title in our <a href="/cards">card list with rank images</a>.</p>
      <p>The stairway is a location, not a confirmation that a specific ending has been reached. Under the documented Darling Died route, you first need a sufficiently heavy loss and a candle to reach the restroom. The fall on the stairs is not guaranteed. If you want to know why a video shows the staircase without the ending, check that it shows the preceding loss and the screen after leaving the restroom. The <a href="/endings#darling-died">Darling Died walkthrough</a> separates those clues.</p>
      <h3>Distinguish a gameplay capture from art files</h3>
      <p>The screenshots here preserve the game interface, including the cards, bottle screens, and environment. For clean standing portraits of Femme Soule, open the character profile. For animation files supplied by the publisher, look for Digital Artworks. The art DLC lists a 66-page PDF as well as illustrations and GIFs. It has a different Steam listing from the soundtrack or the base game. If you installed the game but cannot find the GIF folder, first check the DLC tab for the art pack.</p>
      <p>The launch date helps identify a release trailer or clip, but the shown UI is what explains the example. The game has separate tracks for the theme and background score. If a video is shared for its music rather than the play itself, use the <a href="/media/song">DEMON’S SHOT video and credits</a> or the Steam soundtrack listing to identify it.</p>
      <h3>Match the asset to the question you have</h3>
      <dl>
        <div><dt><strong>What does a House Special bottle look like?</strong></dt><dd>The <a href="/wiki/drinks">bottle gallery and ABV list</a> shows individual bottle art and its known base strength. Look there when two bottles in a screenshot display the same number. Their different shapes and names can matter because they draw different cards.</dd></div>
        <div><dt><strong>Which card rank am I seeing?</strong></dt><dd>Open the card’s detail page and use the level controls under the original card image. The effect table beneath it gives the normal thresholds. A card on a screenshot can be greyed out due to the active Deception even when the same artwork in the detail gallery shows that the rank exists.</dd></div>
        <div><dt><strong>Is the portrait a scene or a standalone character image?</strong></dt><dd>The character page has full-body standing art and a separate gallery of in-game scenes. In an in-game frame, the table, card, or rule belongs to the scene. The portrait is useful when you only need to identify Femme’s clothes and expression.</dd></div>
        <div><dt><strong>Where do I find an ending image?</strong></dt><dd>Some of the <a href="/endings">ending walkthroughs</a> have matching art inside the spoiler controls. Keep them closed if you only want to check off routes. The reveal and launch trailers can show scenes from gameplay or the story without identifying the exact decision that caused them.</dd></div>
      </dl>
      <p>If you compare an English video and a Japanese video, the Steam app is the same even if the uploader uses PUKEY GODDESS SHOT TRICK. Match the drink artwork or card silhouette across the two recordings, then read the local UI for an exact name. Character dialogue is Japanese in both the English and Japanese language listings. The subtitles and interface text are listed separately.</p>
      <p>Use the bottle lineup and the current rule together if you’re comparing a recorded turn with your own. A three-glass frame can show identical positions even though the contents have changed after a shuffle. A frame that also includes the revealed cup, its value and both starting meters gives you enough information to check the example in the <a href="/guides/best-cards#practice">Card Lab</a>.</p>
    </Panel>}
    {page === "media" && <>
      <Panel title="Femme Soule animations" id="animations"><p>The Steam Digital Artworks pack contains GIF animations. Install the add-on, then open Steam Library → Drunken Goddess Reflux → Manage → Browse local files and look for the Digital Artworks folder. For an official animated preview, play the reveal trailer in the <a href="/media#trailers">trailers section</a>.</p><PageLinks entries={[{href:links.artworks,name:"Official artwork and animation pack"},{href:"/femme-soule#expressions",name:"Femme Soule expression gallery"}]}/></Panel>
      <Panel title="Theme song" id="theme-song"><a href="/media/song">Watch the official DEMON’S SHOT music video and see the credits</a></Panel>
    </>}
    {page === "memes" && <>
      <Panel title="Create a caption in the Drunken Goddess Reflux Meme Maker"><MemeMaker/></Panel>
      <Panel title="Image, caption and export settings">
        <ol>
          <li>Start with the bar background or select your own PNG, JPEG, WebP or GIF under 12 MB. The preview fills a 1200 × 630 frame. A tall image may lose part of its top and bottom in the crop, so check the face or game text you want to keep visible.</li>
          <li>Add a top line, a bottom line, or both. Each field accepts up to 110 characters. The caption stays on one line at each edge, so a short phrase usually reads better than a full play-by-play. Reduce the size if the letters crowd important details.</li>
          <li>Set the text color and check how it reads against the dark outline. For a screenshot showing both intoxication meters, leave the important numbers visible. Use the preview before pressing Save PNG.</li>
          <li>Save the file as a PNG. The export is a still image even if the input was a GIF. Use the bar background button to replace your image with the original background without typing your captions again.</li>
        </ol>
        <h3>Caption a real table decision</h3>
        <p>Try a short caption like “Six points left” over “Double-Fist adds six.” The joke works because matching the cap is enough to lose if Femme is still under hers. For a spoiler-free picture, stick to a glass, card, or the bar background and leave the ending art out of frame. For a character reaction, compare the in-game standing and expression images in <a href="/femme-soule#expressions">the Femme Soule gallery</a>.</p>
        <p>Your image and two captions are processed in the browser. The tool exports a file for you to keep or share. The <a href="/media">trailers and animation guide</a> is the place to find official video and Digital Artworks, separate from this PNG editor.</p>
      </Panel>
      <Panel title="Caption examples from a Drunken Goddess Reflux turn">
        <h3>Keep the two meters in the frame</h3>
        <p>Use “Four points of room” and “The five was checked” on an image that shows a current value of 10 and a cap of 14. The first line describes what the player thought about. The second line is the mistake. Knowing which glass is a 5 helps you avoid it, but the reveal does not reduce its value. Keep both meter numbers visible so the joke does not depend on knowing the game’s interface from memory.</p>
        <h3>Show the card order that changed the outcome</h3>
        <p>Try “First I’ll check the nine” and “I played Double-Fist first.” Take a screenshot that shows the Double-Fist card or both selected glasses. The order matters because Double-Fist moves to the pick immediately. If the image is already crowded with the card’s own text, crop it so the card title is readable and leave the explanation to the caption. Use a single line if the screenshot already has an important label across the top.</p>
        <h3>Use a recognizable rule instead of copying dialogue</h3>
        <p>Try “That one is only five” above “Femme just picked Triple.” A screenshot of the active rule and the bottle set makes the point. Under Triple the displayed five-point base drink becomes 15. If you show a margin of ten points to the player cap, the image makes clear why the original plan stopped working. The rule name and a short caption do the work without needing a long quotation from the game.</p>
        <h3>Use the correct label for a close finish</h3>
        <p>A joke about missing Overkill by one works with a Femme total of 39 against a 30 cap. That is a regular win in an ordinary turn, and 40 would be the Overkill. Use a visible final meter rather than an image from before the cups settle. For a simultaneous cap, label it a draw. Those are different outcomes, which can matter to someone recognizing the Level 3 room route in your picture.</p>
        <h3>Caption the room or the mirror without giving away the ending</h3>
        <p>The bar background works when you want to joke about forgetting the mirror after the third win. A screenshot of the mirror or the room door can hint at the next route without showing a spoiler image or final choice. If you are sharing with players in the first story level, leave the name of the key or ending out of the caption until the image itself gives them enough context.</p>
      </Panel>
      <Panel title="Fix the preview before saving">
        <h3>The portrait is cut off</h3>
        <p>The editor fills the wide export frame from the center of the selected image. A narrow standing portrait will lose some vertical space when enlarged to cover that width. Try a landscape screenshot for a full character view, or place your portrait on a wide background first and use that composite as the input. The preview shows the crop that will go into the PNG.</p>
        <h3>The caption looks too narrow or covers the scene</h3>
        <p>The top and bottom fields draw one line each. A long sentence can be squeezed to fit inside the horizontal margin even if it is below the 110-character limit. Shorten the line, lower the font size from its starting setting, or split the idea between the two fields. If a caption covers the character or game meter, using only the other field leaves that part of the source image clear.</p>
        <h3>The image does not open or the save button is disabled</h3>
        <p>Check the file type and size. The input accepts PNG, JPEG, WebP, or GIF and rejects images larger than 12 MB. A file with the right extension can still fail to decode. Try the provided background to see whether the preview works, then choose a supported copy of your image. The Save PNG button becomes available once the preview is ready. If you load a different image, verify the new crop before exporting.</p>
        <h3>I want a still from an animation</h3>
        <p>The output is a single PNG, so it cannot preserve a GIF loop. If you need a particular reaction, choose a still that already shows the expression you want. A preview from a different moment in an animation can change the meaning of the caption. Save the still version after checking the result at the intended sharing size. The original GIF is a separate file.</p>
        <h3>Save separate versions of the same joke</h3>
        <p>Save PNG exports the image as <strong>pandemonium-meme.png</strong>. If you want to compare two captions, save the first before editing it, then rename the downloads in your file browser so they are easy to tell apart. The caption is rendered as part of the exported image. To change it later, use the original source image and re-enter the words instead of adding new text over the flattened caption.</p>
        <p>Use the preview to check why a dark caption may vanish on a dark shelf or why a bright line covers a meter. The outline is dark, so a light text color is a practical starting point over the default bar background. If you are using a source screenshot with window chrome, text overlays, or unrelated content, crop those parts out of the input before you use the editor.</p>
      </Panel>
    </>}
    {page !== "memes" && <Panel title="Explore more media"><PageLinks entries={[{href:"/media/song",name:"Theme song"},{href:"/media#animations",name:"GIFs and animations"},{href:"/media#trailers",name:"Official trailers"},{href:"/media/memes",name:"Meme maker"},{href:links.steam,name:"Official screenshot gallery on Steam"}].filter(entry=>entry.href!=="/media/"+page)}/></Panel>}
  </PageFrame>;
}
