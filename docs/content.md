# Data and media notes

## Data

Editor-maintained JSON under `src/data` holds wiki entries, guides and endings. Use stable slugs because collection saves depend on them. `src/config/site.ts` records official links, videos and dated releases. Editorial source links are kept in this document.

- **Official** means information from the game data, developer, publisher or Steam.
- **Reported** means community-sourced detail. The 35 achievement names and visibility flags were checked against a public report of Steam schema v12. Unlock steps are summarized from community reports and linked where related routes exist.
- **Unverified** flags a partial route. The exact trigger for Self-Pollution is still unresolved.
- **Tested** should be reserved for first-hand in-game confirmation. No game playtesting was performed for this build.

## Pending evidence

- Capture game evidence for all ending branches, the Self-Pollution trigger, item conditions and exact bunny positions.
- Verify Deception reroll prices, additional prerequisites and availability in play. The level data establishes which rules are referenced. The five level assets reference 5, 7, 11, 14 and 14 unique rule IDs respectively, with 17 in the union. Inferno Seven (`0005`) is referenced by all five and Blind Shuffle by the two late-game tables. Neither appears in the public 15-entry Wikily list. Prohibition has localized text but no reference in these five level assets. These are references, not observed draw rates or proof of eligibility in every duel.
- Verify each Steam unlock trigger against the game.
- The expression library uses four public screenshot stills. Add standalone GIF files and more rooms after securing reuse permission and source images.
- Add further guide topics as reliable game evidence becomes available.
- Confirm that the fan-site mailbox receives messages and verify the production site in Search Console before launch.

## Media

The Drinks wiki uses the bottle texture referenced by each of the 12 `DA_Drink_*` records, matched to the English name in the drink localization table. The Souls wiki follows the menu animation reference for each of the 54 `DA_Soul_*` records to the corresponding game sprite. The 13 images in `public/images/wiki/souls` are first frames from those menu animations. `src/data/wiki/soul-artwork.json` records the shared image for each entry. In-game images are prepared as transparent WebP for the working project.

The 35 achievement icons are original Steam CDN JPEGs matched by `TROPHY_*` ID, English name and visibility against the installed Steam schema for app 4150720 and the game’s Trophy name table. Hidden icons follow the spoiler switch. For the item catalogue, the three pickup events identify the silver, gold and goddess key images, while `BP_InteractObject_Rabbit` references the sprite used for Black Bunny. Confirm permission before publishing standalone game art or achievement icons.

The Endings wiki uses the 11 game ending thumbnails referenced by the ending events. The English names come from matching `END_*` entries in `EndingCall`. The challenge event uses the internal texture name `T_ENDING`, stored as `T_ENDING_100` in the unpacked directory. The site requests each thumbnail only when the visitor selects Reveal ending image. The Character profile uses the two transparent `T_FAM_STAND*_I_TYPEA` portraits referenced by the game camera and Level 4 data. Both are resized WebP files in the working project.

The homepage pairs the Steam screenshot of Femme at the counter with the original gothic bar illustration generated in the first iteration. The original illustration is also used as the optional meme background. The publisher's YouTube player and video thumbnails are linked to the original uploads. Artwork packs are linked on Steam. Seven public Steam gameplay screenshots are stored as WebP under public/images/gameplay, credited to Alliance Arts. The publisher’s personal fan-content policy has a screenshot exception. Official music, GIF files and other standalone promotional artwork remain with their publishers.

The fan site’s emblem and sharing artwork are original. The working project includes local card previews under `public/images/cards`. These are the 48 decoded game textures at 452 × 800, encoded as pixel-identical lossless WebP, plus 12 smaller level-one thumbnails. Card design is credited to amebiyori. Confirm permission for standalone card artwork before public distribution. To prepare the logo, favicon, Apple icon, and share PNG with Pillow, run `python scripts/create-brand-assets.py OG_ART.png GOBLET_LOGO.png`. [Publisher fan-content policy](https://alliance-arts.co.jp/en/news-detail/2794/)

### Share artwork and logo prompts

The built-in ImageGen tool generated both originals. The approved raster assets are `/images/og-image.png`, `/logo.png`, `/favicon.ico`, and `/apple-touch-icon.png`.

```text
Stylized concept, 1200:630 wide social preview graphic for an independent Drunken Goddess Reflux fan site. Original still life inside a dark gothic plum and wine-red tavern, a single faceted goblet with a glowing ruby-pink drink, three small shot glasses and two face-down playing cards with plain backs on a polished bar on the right. Subtle lilac highlights and an understated warm-gold art nouveau border. Deep plum negative space on the left. Display exact text on the left in high-contrast elegant white and pink editorial serif typography, two lines ‘Drunken Goddess’ and ‘Reflux’; below in restrained uppercase ‘INDEPENDENT FAN SITE’. Keep all text and key objects well inside the middle 80% width and middle 74% height so this card crops easily, large legible letters. Sharp, polished share graphic. Original still life; no portraits, characters, game screenshots, official logos, extra lettering or watermark.
```

```text
Logo-brand. Original favicon-ready mark for an independent gothic tavern game fan site. Transparent square canvas. A single simplified angular wine goblet with a bold ivory outline, a distinctive faceted ruby-pink diamond of liquid, and a tiny pale gold sparkle at the top right. Enclosed by a dark plum rounded lozenge with a narrow rose rim. Geometric flat vector-like design, large silhouette, negative space, deliberate symmetry except sparkle, high contrast and readable at 16 pixels. Fill 88% of frame. Only the emblem; no text, no lettering, no game character, no official game icon, no watermark, no cast shadow.
```

## Sitemap updates

The local `npm run build` command also updates `src/seo/page-revisions.json`. The `npm run seo:update` command runs the same process. The script compares each URL’s prerendered main content, title, description, links, media and structured data. If the revision ledger changes, it runs a second build to include the new dates in the sitemap. Layout-only rebuilds and footer copyright updates keep the previous dates. Commit the generated ledger with the content changes so Vercel can reuse the dates. Vercel builds from the committed ledger. The local release audit checks for missing or stale revisions in the prerendered content.

For a release check, set `NEXT_PUBLIC_SITE_URL=https://drunkengoddessreflux.com` locally, rebuild and run `npm run audit:release`. Vercel production enables indexing automatically. Local and preview builds also show the production URLs in `/sitemap.xml` for inspection. They keep `noindex` on their pages and omit the sitemap declaration from `robots.txt` when indexing is disabled.

### Bar artwork prompt

Wide panoramic website hero illustration, original anime background painting of a dark gothic cocktail bar in rose, magenta and plum, 3:1 composition. On the right a striking oversized cut-crystal goblet of ruby liquid rests on a dark polished bar near a few patterned playing card backs, and a simple pink neon rabbit silhouette glows in the far right background, softly out of focus behind old bottle shelves and gothic arches. Luminous glass reflections, rich painterly detail, dramatic visual focus on the right. Left 42 percent fades naturally to nearly black plum negative space for website headlines. Edge to edge. No characters, no words, no typography, no logos, no user interface, no screenshot. Original editorial mood art.

## Strategy reference

`src/data/strategy/playbook.json` holds editorial tactics and hypothetical worked examples. The practice engine compares known glass allocations with deterministic base effects and labels Bell success and failure as separate branches. The developer guide remains the primary source for the turn order and outcome rules.

The unpacked `DA_Drink_*`, `DA_SkillItemV2_*` and localization data corroborate 12 drink bases or dynamic effects, the thresholds of 10 playable cards, the two status cards, and the names and effects of 54 souls. The `Trophy` and `EndingCall` localization tables corroborate 35 achievement names and 11 ending names. Unlock triggers still depend on route evidence.

`src/data/wiki/progression.json` records player bonuses from `DT_PlayerLevelStatus`, 12 story limits from `DA_GameLevel_01` through `_04`, and 99 Straight limits from `DA_GameLevel_05`. The five level assets reference 17 Deceptions. The 99 Showdowns calculator compares one skip at a time and keeps the final match as a required win. Screenshot hotspots stay limited to visible landmarks.

The Pukey Kiss practice scenario uses the published in-game card text and the standard one-cup selection for each participant. It compares outcomes against the same turn without the card. In [the recorded Femme Water turn](https://www.youtube.com/watch?v=p6qROdwMcCc&t=28s), the player selects 99 from a table of −3, 99, −3 and stays at 37/39. Femme drinks one of the Water glasses and goes from 29/78 to 125/78. The lab leaves player-selected Water and possible zero-floor ordering unresolved. It does not model overlapping Deceptions or status-card modifiers for this play.

### Editorial links

- [Developer strategy guide](https://steamcommunity.com/app/4150720/discussions/0/564801369037611572/)
- [Community ending walkthrough](https://gamerblurb.com/articles/drunken-goddess-reflux-all-endings-guide)
- [Steam community achievement walkthrough](https://steamcommunity.com/sharedfiles/filedetails/?id=3853075165) for the One Night prerequisite, fragment pickup, Level 3 door branches and the reported zero-cap Self-Pollution route. The exact Self-Pollution trigger has not been independently tested.
- [Steam achievement stats](https://steamcommunity.com/stats/4150720/achievements)
- [Steam achievement schema report](https://vaagame.com/en-US/guides/drunken-goddess-reflux-achievements)
- [Community Deception reference](https://wikily.gg/drunken-goddess-reflux/femme-deception)
- [Astaquila conditions](https://wikily.gg/drunken-goddess-reflux/femme-deception/astaquila) and [community rule weights and prerequisites](https://drunkengoddess.wikitactics.com/femme-rules/). The Astaquila rule is referenced by levels 3–5. Reports agree that the Goddess Fragment matters in Level 3 and differ on the exact half-limit check. The exact cutoff and mode-specific behavior have not been observed here. The two-House-Special condition for Chaos Trick remains community-reported.
- [Community card descriptions and thresholds](https://wikily.gg/drunken-goddess-reflux/tricks)
- [Community soul reference](https://wikily.gg/drunken-goddess-reflux/souls)
- [Community liquor reference](https://wikily.gg/drunken-goddess-reflux/drinks)
- [GameTruth card order and Overkill examples](https://www.gametruth.com/guides/drunken-goddess-reflux-cards-overkill/)
- [TreyexGaming upgrade tables](https://www.treyexgaming.com/drunken-goddess-reflux-cards-guide/)
- [Detailed Pukey Kiss card description](https://grindnstrat.com/drunken-goddess-reflux-cards-guide/)
- [Pukey Kiss and the current-turn transfer](https://tposegaming.com/drunken-goddess-reflux-intoxication/#how-to-use-pukey-kiss)
- [Pukey Kiss card text and images](https://drunkengoddess.wikitactics.com/cards/#pukey-kiss)
