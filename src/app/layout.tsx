import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Kantumruy_Pro } from "next/font/google";
import "./globals.css";

import { StructuredData } from "@/app/components/seo/StructuredData";
import { SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Khmer text (anything inside lang="km"), see globals.css.
const kantumruy = Kantumruy_Pro({
  variable: "--font-kantumruy",
  subsets: ["khmer", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Search and sharing (SEO): title, description, canonical address, and the
// preview shown when the link is shared (opengraph-image.jpg in this folder).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_SHORT_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "property management Phnom Penh",
    "cleaning company Phnom Penh",
    "building cleaning Cambodia",
    "window cleaning Phnom Penh",
    "security guards Phnom Penh",
    "building maintenance Phnom Penh",
    "condominium management Cambodia",
    "office cleaning Phnom Penh",
    "hotel cleaning Phnom Penh",
    "Win Clean",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Property management",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["fr_FR", "km_KH"],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Phone numbers are links already; don't let iOS restyle other numbers.
  formatDetection: { telephone: false },
};

// Runs before the page is shown (see src/app/motion.css): "js" lets
// elements wait hidden for their scroll reveal; if the motion script hasn't
// started after 3s, "motion-off" shows everything.
const MOTION_HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");setTimeout(function(){if(!d.classList.contains("motion-ready"))d.classList.add("motion-off")},3000)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The head script adds classes to <html> before React starts
    // (suppressHydrationWarning: they are expected to differ from the server
    // HTML). data-scroll-behavior: in-page links scroll smoothly
    // (globals.css), page navigations don't.
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${kantumruy.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_HEAD_SCRIPT }} />
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
