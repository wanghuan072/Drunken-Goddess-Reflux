import { MediaPage, mediaPages } from "@/page/info/MediaPages";
import { pageMetadata } from "@/seo/metadata";

export const metadata = pageMetadata("/media/song", ...mediaPages.song);
export default function Page() {return <MediaPage page="song"/>;}
