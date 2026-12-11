import { Panel } from "@/components/content/Content";

export default function ExplorationNotes() {
  return <>
    <Panel title="Black bunny candidate locations" id="bunny-locations">
      <p>Community documentation reports eight possible hiding spots across Pandemonium. Check the space you can access after the current duel. The bunny rewards 50 coins and can leave a note during story play.</p>
      <ul><li><strong>Bar and main room</strong> · the bar table, a box, the treasure chest, under Femme’s table, and the stool near the armor.</li><li><strong>Restroom</strong> · one reported spot. Explore here after losing with a candle remaining.</li><li><strong>Femme’s room</strong> · two reported spots. Look after unlocking the room through a Level 3 or later Overkill.</li></ul>
      <p><a href="/wiki/achievements#trophy-32">Bunny achievement</a></p>
    </Panel>
    <Panel title="Triptych and room access" id="triptych">
      <p>After qualifying for Femme’s room, inspect its painting during the morning exploration. The second painting is in the restroom after a loss. The third is beside the armor in the main bar. <a href="/endings#pandoras-box">See the Pandora’s Box route</a>.</p>
    </Panel>
  </>;
}
