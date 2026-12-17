import type { Metadata } from "next";
import type { ReactNode } from "react";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import { name, siteUrl } from "@/config/site";
import { searchIndex } from "@/lib/search";
import "@/style/globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: name,
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><head>
    <script id="google-tag-manager" dangerouslySetInnerHTML={{ __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      gtag('js', new Date());
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

      const container = document.createElement('script');
      container.async = true;
      container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-N5JPFGVG';
      document.head.appendChild(container);
    ` }}/>
  </head><body>
    <a href="#main" className="skip">Skip to content</a>
    <AppHeader index={searchIndex}/>
    <main id="main">{children}</main>
    <AppFooter/>
  </body></html>;
}
