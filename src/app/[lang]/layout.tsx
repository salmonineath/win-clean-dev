import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Inter, Kantumruy_Pro } from "next/font/google";
import "../globals.css";

import { I18nProvider } from "@/app/components/I18nProvider";
import { StructuredData } from "@/app/components/seo/StructuredData";
import { isSupportedLanguage, languagePath, SUPPORTED_LANGUAGES, type Language } from "@/i18n/config";
import { SITE_META, SITE_NAME, SITE_SHORT_NAME, SITE_URL } from "@/lib/site";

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

// The three language pages: / (English), /fr and /km (WC-10). Built at build
// time; any other first path segment is a 404.
export function generateStaticParams() {
  return SUPPORTED_LANGUAGES.map((lang) => ({ lang }));
}
export const dynamicParams = false;

// hreflang: each language page names the others, and English is the default
// for any other language (x-default).
const LANGUAGE_ALTERNATES = {
  ...Object.fromEntries(SUPPORTED_LANGUAGES.map((language) => [language, languagePath(language)])),
  "x-default": "/",
};

const pageLanguage = (lang: string): Language => {
  if (!isSupportedLanguage(lang)) notFound();
  return lang;
};

// The preview shown when the link is shared (public/opengraph-image.jpg).
// Kept in public/ rather than as app/opengraph-image.jpg so Next's own pages
// (404, error) don't pick it up without the site address.
// Its description is in the page's language (SITE_META).
const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

// Search and sharing (SEO): title, description, canonical address, language
// versions and the share preview.
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const language = pageLanguage((await params).lang);
  const { title, description, ogLocale, shareImageAlt } = SITE_META[language];
  const shareImage = { ...SHARE_IMAGE, alt: shareImageAlt };
  const path = languagePath(language);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${SITE_SHORT_NAME}` },
    description,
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
    alternates: { canonical: path, languages: LANGUAGE_ALTERNATES },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      locale: ogLocale,
      alternateLocale: SUPPORTED_LANGUAGES.filter((other) => other !== language).map((other) => SITE_META[other].ogLocale),
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    // Phone numbers are links already; don't let iOS restyle other numbers.
    formatDetection: { telephone: false },
  };
}

// Runs before the page is shown (see src/app/motion.css): "js" lets
// elements wait hidden for their scroll reveal; if the motion script hasn't
// started after 3s, "motion-off" shows everything.
const MOTION_HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");setTimeout(function(){if(!d.classList.contains("motion-ready"))d.classList.add("motion-off")},3000)})()`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const language = pageLanguage((await params).lang);
  return (
    // The head script adds classes to <html> before React starts
    // (suppressHydrationWarning: they are expected to differ from the server
    // HTML). data-scroll-behavior: in-page links scroll smoothly
    // (globals.css), page navigations don't.
    <html
      lang={language}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${kantumruy.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_HEAD_SCRIPT }} />
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col">
        <I18nProvider language={language}>{children}</I18nProvider>
      </body>
    </html>
  );
}
