import { contactEmail, domain, fanSiteNotice } from "@/config/site";
import { PageFrame, Panel } from "@/components/content/Content";
import JsonLd from "@/seo/JsonLd";

const email = <a href={`mailto:${contactEmail}`}>{contactEmail}</a>;

export const policies = {
  "/legal/privacy-policy": {
    description: "How this fan site handles saved progress, YouTube videos, website requests, and messages you send us.",
    sections: [
      { heading:"How you use the site", body:<p>You can read the site without creating an account. Site search runs in your browser using the page list delivered with the site. The site does not ask for payment details.</p> },
      { heading:"What stays in your browser", body:<p>Checklist selections are saved to this site’s local browser storage. They are available to the same browser profile on the same device and are separate from your Steam save. Clear this site’s data in your browser to remove them. Images you choose in the meme maker are processed in the browser and are not uploaded by the tool.</p> },
      { heading:"Requests and embedded media", body:<p>To deliver pages and keep the site available, the hosting provider may process request information such as your IP address, the requested URL, and browser details. Some pages display YouTube thumbnails or load a YouTube player. These features make requests to Google services, which handle that activity under their own privacy policy. Steam, Discord, X, and other sites handle visits to their pages under their own policies.</p> },
      { heading:"When you email us", body:<p>We use your address and the details you send to respond, investigate the issue, and keep a record of the exchange where needed. Please omit passwords, payment details, and any personal information unrelated to your request.</p> },
      { heading:"Privacy requests", body:<p>Email {email} about your information or to request that we review or delete an email you sent. Tell us which correspondence you mean so we can locate it.</p> },
    ],
  },
  "/legal/terms-of-service": {
    description: "Terms for reading the guides, using the Card Lab and checklists, and following links to third-party services.",
    sections: [
      { heading:"Use of the site", body:<p>The guides, checklists, and Card Lab are available for personal use. Please use them in a way that respects the rights of other people and keeps the site available. Do not attempt to gain unauthorized access, disrupt the service, or impersonate the site or the game’s creators.</p> },
      { heading:"Guides, prices, and game updates", body:<p>Game updates can change mechanics, prices, availability, and unlock conditions. Card Lab results depend on the selected inputs and the interactions the lab covers. Your actual draw, active rules, and game version can change the outcome. Check the store listing before buying.</p> },
      { heading:"Your saves and files", body:<p>Checkmarks live in your browser and do not change your in-game save or Steam achievements. Export anything you want to keep from the meme maker before closing the page. Use images you have permission to use, especially if you plan to share the result.</p> },
      { heading:"Third-party services and changes", body:<p>Purchases, refunds, and third-party services follow their own terms. Pages and tools may be revised as the game changes. For questions about these terms or a page on this site, email {email}.</p> },
    ],
  },
  "/legal/copyright": {
    description: "Rights in the game and this fan site’s original work, plus how to request a correction or removal.",
    sections: [
      { heading:"Rights in the game", body:<p>Drunken Goddess Reflux and its game imagery, characters, artwork, music, and trademarks belong to their respective rights holders. {fanSiteNotice}</p> },
      { heading:"Original work on this site", body:<p>The site’s copyright notice applies to its original writing, design, and illustrations where the site holds those rights. It does not grant permission to reuse game material or third-party work. Check the relevant rights holder’s terms before republishing a game image.</p> },
      { heading:"Rights and credit inquiries", body:<p>Email {email} with the page URL, the material in question, and what you’d like corrected or removed. For a rights request, identify the work and explain your connection to it or your authority to act for the rights holder. Provide a way for us to reply.</p> },
    ],
  },
  "/legal/about-us": {
    type: "AboutPage",
    description: "Learn what this independent Drunken Goddess Reflux fan site covers, how gameplay details are checked, and how to send a correction.",
    sections: [
      { heading:"What the site covers", body:<p>{fanSiteNotice} The site helps players look up a card during a duel, find a story branch, or work out what to do next in Pandemonium.</p> },
      { heading:"How we check gameplay details", body:<p>We compare card and menu text with documented game rules and recorded turns where available. The Card Lab shows the meters and glasses used in its examples. If a trigger or interaction is uncertain, the page says where the uncertainty matters.</p>, id:"editorial-policy" },
      { heading:"Corrections", body:<p>Found a route that behaves differently? <a href="/legal/contact-us">Send us the page and what happened in your run</a>. Details such as the difficulty, story stage, card level, and active rule can help us reproduce the difference.</p> },
    ],
  },
  "/legal/contact-us": {
    type: "ContactPage",
    description: "Email the fan site about a gameplay correction, accessibility issue, privacy request, or rights inquiry.",
    sections: [
      { heading:"Email the fan site", body:<p>Write to {email} about an article, site feature, accessibility issue, privacy request, or copyright concern on {domain}.</p> },
      { heading:"Report a gameplay correction", body:<p>Include the page URL and the sentence or table entry that needs attention. For a duel, include the glass values, card rank, both meters, the active Deception, and what happened after the pick. A screenshot or video timestamp can help if you already have one.</p> },
      { heading:"Report a site problem", body:<p>Tell us the device and browser, the page you were on, and the action that led to the problem. For a copyright request, see <a href="/legal/copyright">what to include in a rights inquiry</a>.</p> },
      { heading:"Game and Steam support", body:<p>This mailbox handles the fan site. For game crashes, purchases, refunds, or Steam account issues, use the game’s official support channel. Never send your Steam password or payment information to this mailbox.</p> },
    ],
  },
} satisfies Record<string, {description: string; type?: string; sections: {heading: string; body: React.ReactNode; id?: string}[]}>;

export type PolicyPath = keyof typeof policies;

export function LegalPage({ path, title }: {path: PolicyPath; title: string}) {
  const policy = policies[path];
  return <PageFrame title={title} description={policy.description} trail={[[title,path]]}>
    {policy.sections.map(section=><Panel key={section.heading} title={section.heading} id={"id" in section?section.id:undefined}>{section.body}</Panel>)}
    {"type" in policy&&<JsonLd value={{"@type":policy.type,name:title,description:policy.description}}/>}
  </PageFrame>;
}
