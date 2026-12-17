import { usePathname } from "next/navigation";

import { languagePath, type Language } from "@/i18n/config";

// The menu links point at sections of the home page ("#about", "#quote").
// On another page (a news article) they lead back to the home page of the
// same language: "/#about", "/fr#about".
export const useSectionHref = (language: Language) => {
  const pathname = usePathname();
  const home = languagePath(language);
  const onHome = pathname === home || pathname === `/${language}`;
  return (href: string) => (href.startsWith("#") && !onHome ? home + href : href);
};
