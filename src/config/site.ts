export const name = "Drunken Goddess Reflux";
export const domain = "drunkengoddessreflux.com";
export const siteUrl = `https://${domain}`;
export const allowIndexing = process.env.VERCEL_ENV === "production" || (!process.env.VERCEL_ENV && process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") === siteUrl);
export const contactEmail = `support@${domain}`;
export const fanSiteNotice = "An independent fan site for Drunken Goddess Reflux, unaffiliated with Alliance Arts or WHO YOU.";
export const socialImage = "/images/og-image.png";
export const publisher = {
  "@type": "Organization",
  "@id": `${siteUrl}/#publisher`,
  name: `${name} Fan Site`,
  url: `${siteUrl}/legal/about-us`,
  logo: `${siteUrl}/logo.png`,
};
export const checked = "December 9, 2026";
export const japaneseTitle = "PUKEY GODDESS SHOT TRICK";
export const usSteamPrices = {
  checked: "December 11, 2026",
  base: "$4.99",
  soundtrack: "$7.99",
  artworks: "$7.99",
  bundle: "$16.77",
  separately: "$20.97",
};

export const links = {
  steam: "https://store.steampowered.com/app/4150720/Drunken_Goddess_Reflux/",
  support: "https://help.steampowered.com/en/wizard/HelpWithGame/?appid=4150720",
  community: "https://steamcommunity.com/app/4150720/",
  news: "https://store.steampowered.com/news/app/4150720",
  rights: "https://alliance-arts.co.jp/en/news-detail/2794/",
  discord: "https://alliance-arts.co.jp/redirect/whoyou_discord/",
  social: "https://x.com/pukeygoddess",
  streaming: "https://avex.lnk.to/demonsshot",
  soundtrack: "https://store.steampowered.com/app/5614660/",
  artworks: "https://store.steampowered.com/app/5614680/",
  bundle: "https://store.steampowered.com/bundle/105995/SPECIAL_DARLING_EDITION/",
};

export const videos = {
  song: { id: "OWDcn7hl16A", title: "DEMON'S SHOT", creator: "Aiobahn +81 feat. DEMONDICE", date: "2026-09-29" },
  reveal: { id: "SRFDW2Pm9nk", title: "Official Reveal Trailer", creator: "Alliance Arts", date: "2026-04-25" },
  launch: { id: "ObeBlUXIzqM", title: "Official Launch Trailer", creator: "Alliance Arts", date: "2026-12-08" },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Femme Soule", href: "/femme-soule" },
  { label: "Endings", href: "/endings" },
  { label: "Cards", href: "/cards" },
  { label: "Game Info", href: "/game-info", children: [["Price, DLC & Special", "/game-info/price"], ["Gameplay", "/game-info/gameplay"], ["Updates", "/game-info#updates"]] },
  { label: "Wiki", href: "/wiki" },
  { label: "Guides", href: "/guides" },
];

export const legal = [
  ["Privacy Policy", "/legal/privacy-policy"],
  ["Terms of Service", "/legal/terms-of-service"],
  ["Copyright", "/legal/copyright"],
  ["About Us", "/legal/about-us"],
  ["Contact Us", "/legal/contact-us"],
] as const;

export const updates = [
  { date: "2026-12-08", title: "Drunken Goddess Reflux launches on Steam", description: "The Windows edition, soundtrack and digital artwork pack are available on Steam." },
  { date: "2026-12-07", title: "Fan content and streaming guidelines updated", description: "Alliance Arts added provisions covering game commentary and video publication." },
  { date: "2026-10-16", title: "Public demo plan replaced by a closed playtest", description: "Alliance Arts canceled the public October demo and held limited online play sessions instead." },
];

export const faq = [
  ["What is Drunken Goddess Reflux?", "It is a single-player survival game where you face Femme Soule in a shot-glass duel and explore Pandemonium between matches."],
  ["What is the character’s name in Drunken Goddess Reflux?", "The demon hosting you in Pandemonium is Femme Soule. Nanahira voices her."],
  ["How much does Drunken Goddess Reflux cost?", `The US Steam base game was ${usSteamPrices.base} USD when checked on ${usSteamPrices.checked}. Steam shows the current price in your region.`],
  ["Is Drunken Goddess Reflux coming to PS5?", "A PS5 version had no official announcement as of December 9, 2026. Steam lists the Windows PC release."],
  ["How many endings are in the game?", "The developer lists 11 endings: seven Bad Ends, a True End?, a True End, and two Happy Ends."],
  ["What is the Drunken Goddess Reflux theme song?", "DEMON’S SHOT was composed and arranged by Aiobahn +81, with lyrics and vocals by DEMONDICE."],
];
