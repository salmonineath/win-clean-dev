import type { MetadataRoute } from "next";

import { SITE_DESCRIPTION, SITE_NAME, SITE_SHORT_NAME } from "@/lib/site";

// Web app manifest: name, colours and icon when the site is saved to a phone.
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,
        short_name: SITE_SHORT_NAME,
        description: SITE_DESCRIPTION,
        start_url: "/",
        display: "browser",
        background_color: "#ffffff",
        theme_color: "#1a5192",
        icons: [
            { src: "/icon.png", sizes: "512x512", type: "image/png" },
            { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
        ],
    };
}
