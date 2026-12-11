import { PageFrame, PageLinks, Panel } from "@/components/content/Content";

export default function NotFound() {
  return <PageFrame title="This door is locked" description="We couldn’t find that page in Pandemonium." trail={[["Page not found","/404"]]}>
    <Panel title="Find your way back"><PageLinks entries={[{href:"/",name:"Home"},{href:"/wiki",name:"Browse the Wiki"},{href:"/guides",name:"Explore Guides"}]}/></Panel>
  </PageFrame>;
}
