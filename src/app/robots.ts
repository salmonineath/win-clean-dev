import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

// robots.txt: every search engine and AI crawler may read the whole site
// (AI assistants such as ChatGPT, Claude, Perplexity and Gemini are listed by
// name so the permission is explicit).
const AI_CRAWLERS = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: "*", allow: "/" },
            { userAgent: AI_CRAWLERS, allow: "/" },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
