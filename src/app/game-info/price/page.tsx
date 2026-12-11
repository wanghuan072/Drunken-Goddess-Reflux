import { PricePage } from "@/page/info/GameInfoTopics";
import { pageMetadata } from "@/seo/metadata";
import { usSteamPrices } from "@/config/site";

export const metadata = pageMetadata("/game-info/price", "Drunken Goddess Reflux Price, DLC & Special Darling Edition", `US Steam price: ${usSteamPrices.base} for the base game, ${usSteamPrices.bundle} for the Special Darling Edition. Compare the game, soundtrack and Digital Artworks.`);

export default PricePage;
