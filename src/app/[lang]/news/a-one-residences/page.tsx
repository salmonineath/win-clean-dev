import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { MotionRuntime } from "@/app/components/motion/MotionRuntime";
import { JsonLd, ORG_ID } from "@/app/components/seo/StructuredData";
import { Footer } from "@/app/layouts/Footer";
import { SECTION_IDS } from "@/app/layouts/navLinks";
import { Navbar } from "@/app/layouts/Navbar";
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  languagePath,
  resources,
  SUPPORTED_LANGUAGES,
  type Language,
} from "@/i18n/config";
import {
  NEWS_ARTICLE_URL,
  NEWS_PAGE_PATH,
  NEWS_PHOTOS,
  NEWS_PUBLISHED,
  SITE_META,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

// The A-One Residences news as its own page, in each language:
// /news/a-one-residences, /fr/news/... and /km/news/... (so search engines
// can list and show it). The texts are those of the home page's Latest news
// section (latestNews.json); the full story is on Fresh News.

const articlePath = (language: Language) =>
  (language === DEFAULT_LANGUAGE ? "" : `/${language}`) + NEWS_PAGE_PATH;

const pageLanguage = (lang: string): Language => {
  if (!isSupportedLanguage(lang)) notFound();
  return lang;
};

const texts = (language: Language) => resources[language].latestNews;

export async function generateMetadata({ params }: PageProps<"/[lang]/news/a-one-residences">): Promise<Metadata> {
  const language = pageLanguage((await params).lang);
  const text = texts(language);
  const title = text.article.title;
  const description = text.articlePage.description;
  const path = articlePath(language);
  const images = NEWS_PHOTOS.map((photo) => ({
    url: photo.src,
    width: photo.width,
    height: photo.height,
    type: "image/png",
    alt: text.photos[photo.key],
  }));
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(SUPPORTED_LANGUAGES.map((other) => [other, articlePath(other)])),
        "x-default": articlePath(DEFAULT_LANGUAGE),
      },
    },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      locale: SITE_META[language].ogLocale,
      publishedTime: NEWS_PUBLISHED,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function NewsArticlePage({ params }: PageProps<"/[lang]/news/a-one-residences">) {
  const language = pageLanguage((await params).lang);
  const text = texts(language);
  const home = languagePath(language);
  const url = SITE_URL + articlePath(language);

  // NewsArticle and breadcrumb for search engines; the article is based on
  // the Fresh News report.
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: text.article.title,
        description: text.articlePage.description,
        articleBody: text.article.body,
        datePublished: NEWS_PUBLISHED,
        inLanguage: language,
        image: NEWS_PHOTOS.map((photo) => SITE_URL + photo.src),
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        about: { "@id": ORG_ID },
        contentLocation: { "@type": "Place", name: text.article.location },
        isBasedOn: {
          "@type": "NewsArticle",
          url: NEWS_ARTICLE_URL,
          publisher: { "@type": "Organization", name: "Fresh News" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: text.articlePage.home, item: SITE_URL + home.replace(/^\/$/, "") },
          { "@type": "ListItem", position: 2, name: text.title, item: `${SITE_URL}${home === "/" ? "" : home}/#${SECTION_IDS.news}` },
          { "@type": "ListItem", position: 3, name: text.article.title, item: url },
        ],
      },
    ],
  };

  const newsHref = `${home === "/" ? "" : home}/#${SECTION_IDS.news}`;
  const linkClass =
    "rounded-[2px] underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    // Navy from the top, so the see-through navbar sits on the same colour.
    <div className="flex flex-1 flex-col bg-[#0c1828]">
      <JsonLd data={data} />
      <Navbar />
      <main lang={language} className="flex-1 font-[family-name:var(--font-inter)] text-white">
        <article className="mx-auto flex max-w-[800px] flex-col gap-8 px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
          <nav aria-label="Breadcrumb" className="text-sm leading-6 text-white/70">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href={home} className={`${linkClass} -my-1 inline-block py-1`}>
                  {text.articlePage.home}
                </Link>
              </li>
              <li aria-hidden>›</li>
              <li>
                <Link href={newsHref} className={`${linkClass} -my-1 inline-block py-1`}>
                  {text.title}
                </Link>
              </li>
            </ol>
          </nav>

          <header data-reveal-group="" className="flex flex-col gap-4">
            <p data-reveal-item="" className="flex flex-wrap items-center gap-x-3 text-sm leading-5 font-semibold text-[#52b9ff]">
              <time dateTime={NEWS_PUBLISHED}>{text.article.date}</time>
              <span aria-hidden className="h-3 w-px bg-current" />
              <span>{text.article.location}</span>
            </p>
            <h1 data-reveal-item="" className="text-[32px] leading-10 font-medium tracking-[-0.64px] sm:text-[48px] sm:leading-[60px] sm:tracking-[-0.96px]">
              {text.article.title}
            </h1>
          </header>

          <figure className="flex flex-col gap-3">
            <Image
              src={NEWS_PHOTOS[0].src}
              alt={text.photos.ribbon}
              width={NEWS_PHOTOS[0].width}
              height={NEWS_PHOTOS[0].height}
              sizes="(min-width: 848px) 800px, 100vw"
              priority
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="lead-line text-xs leading-4 text-white/70 sm:text-sm">{text.caption}</figcaption>
          </figure>

          <p className="text-base leading-7 text-white/85 sm:text-lg sm:leading-8">{text.article.body}</p>

          <dl className="flex flex-col">
            {(["building", "scope"] as const).map((fact) => (
              <div key={fact} className="flex flex-col gap-1 border-t border-[#30445a] py-3 last:border-b sm:flex-row sm:gap-6">
                <dt className="text-sm leading-5 text-white/70 sm:w-[120px] sm:shrink-0 sm:text-base sm:leading-6">
                  {text.article.facts[fact].label}
                </dt>
                <dd className="text-base leading-6">{text.article.facts[fact].value}</dd>
              </div>
            ))}
          </dl>

          <blockquote className="flex flex-col gap-2 border-l-2 border-[#52b9ff] pl-5">
            <p className="text-xl leading-[30px] font-medium sm:text-2xl sm:leading-8">{text.quote}</p>
            <footer className="lead-line text-sm leading-5 text-white/70">{text.quoteSource}</footer>
          </blockquote>

          <figure className="flex flex-col gap-3">
            <Image
              src={NEWS_PHOTOS[1].src}
              alt={text.photos.guests}
              width={NEWS_PHOTOS[1].width}
              height={NEWS_PHOTOS[1].height}
              sizes="(min-width: 848px) 800px, 100vw"
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <div className="flex flex-col gap-4 border-t border-[#30445a] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={NEWS_ARTICLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-[2px] text-base leading-6 font-semibold hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {text.article.readMore}
              <Image
                src="/images/latest-news/arrow-up-right.svg"
                alt=""
                width={24}
                height={24}
                className="shrink-0 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
            <Link href={home} className={`${linkClass} -my-1 py-1 text-sm leading-6 text-white/70`}>
              ← {text.articlePage.backHome}
            </Link>
          </div>
        </article>
      </main>
      <Footer />
      <MotionRuntime />
    </div>
  );
}
