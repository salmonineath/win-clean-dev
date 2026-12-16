import type { Metadata } from "next";
import { Inter, Kantumruy_Pro } from "next/font/google";
import Link from "next/link";
import "./globals.css";

import { SITE_SHORT_NAME, SITE_URL } from "@/lib/site";

// 404 for any address that isn't a page (the pages are /, /fr and /km). Its
// own full HTML: the root layout is per language (app/[lang]/layout.tsx), so
// there is no single layout to put a 404 in. Next marks it "noindex" itself.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const kantumruy = Kantumruy_Pro({ variable: "--font-kantumruy", subsets: ["khmer", "latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Page not found | ${SITE_SHORT_NAME}`,
};

const LINKS = [
  { href: "/", lang: "en", text: "Page not found. Back to the home page" },
  { href: "/fr", lang: "fr", text: "Page introuvable. Retour à l'accueil" },
  { href: "/km", lang: "km", text: "រកមិនឃើញទំព័រ។ ត្រឡប់ទៅទំព័រដើម" },
];

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${kantumruy.variable} h-full antialiased`}>
      {/* Styled on a wrapper: globals.css sets body's colours and font. */}
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#001736] px-4 py-16 text-center font-[family-name:var(--font-inter)] text-white">
          <p className="text-6xl leading-none font-semibold">404</p>
          <ul className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <li key={link.lang} lang={link.lang}>
                <Link
                  href={link.href}
                  className="link-underline rounded-[4px] py-1 text-base leading-6 hover:text-[#52b9ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#52b9ff]"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
