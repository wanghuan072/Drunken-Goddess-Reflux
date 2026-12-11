import { MediaPage, mediaPages } from "@/page/info/MediaPages";
import { pageMetadata } from "@/seo/metadata";

export const metadata = pageMetadata("/media", ...mediaPages.media);
export default function Page() {return <MediaPage page="media"/>;}
