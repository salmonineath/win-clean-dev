import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Kantumruy_Pro } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Win Clean",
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
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
