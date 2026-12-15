import "i18next";

import type { resources } from "./config";

// Type-checks translation keys against the English files in ./locales/en.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "navbar";
    resources: (typeof resources)["en"];
  }
}
