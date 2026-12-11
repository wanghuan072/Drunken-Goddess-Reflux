import { MediaPage, mediaPages } from "@/page/info/MediaPages";
import { pageMetadata } from "@/seo/metadata";

export const metadata = pageMetadata("/media/memes", ...mediaPages.memes);
export default function Page() {return <MediaPage page="memes"/>;}
