import type { Metadata } from "next";
import { Suspense } from "react";
import { calSans, playfairDisplay } from "./fonts";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { ScrollManager } from "@/components/ScrollManager";
import {
  buildOrganizationJsonLd,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  LEGAL_ENTITY_NAME,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | BRIPHA",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: LEGAL_ENTITY_NAME, url: SITE_URL }],
  creator: LEGAL_ENTITY_NAME,
  publisher: LEGAL_ENTITY_NAME,
  category: "Pharmaceutical Manufacturing",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 2560,
        height: 1440,
        alt: "BRIPHA pharmaceutical contract manufacturing cleanroom facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${calSans.variable} ${playfairDisplay.variable} min-h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/hero/bripha_hero_01_mobile.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/hero/bripha_hero_01.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full bg-page font-sans text-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildOrganizationJsonLd()),
          }}
        />
        <LenisProvider>
          <EnquiryProvider>
            <Suspense fallback={null}>
              <ScrollManager />
            </Suspense>
            {children}
            <Footer />
          </EnquiryProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
