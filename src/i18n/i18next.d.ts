import "i18next";

import type { resources } from "./config";

// Type-checks translation keys: t("links.about") is checked against en/navbar.json.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "navbar";
    resources: (typeof resources)["en"];
  }
}
