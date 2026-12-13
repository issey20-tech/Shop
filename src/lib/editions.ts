// Keep the original bookmarks for the primary language of each photo essay.
export const mountain = "annapurna-base-camp";
export const island = "maldives-and-sri-lanka";
export const alternate: Record<string, string | undefined> = {
  [mountain]: mountain + "-dv",
  [island]: island + "-en",
};

export function editionUrl(slug: string, language: "en" | "dv") {
  const primary = slug === island ? "dv" : "en";
  const path = language === primary ? slug : alternate[slug];
  return path ? `/entry/${path}/` : undefined;
}
