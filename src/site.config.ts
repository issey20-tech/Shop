// Journal settings. Change these to your own details.
// Everything here shows on the public site, so only put in what you're happy for anyone to see.

export type SiteConfig = {
  name: string;
  author: string;
  tagline: string;
  description: string;
  // Paragraphs for the About page.
  about: string[];
  // Optional ways to reach you. Leave any of them empty ("") to hide it.
  email: string;
  instagram: string;
  showSampleNotice: boolean;
};

export const site: SiteConfig = {
  name: "Field Notes",
  author: "Your Name",
  // One line under the journal's name on the home page.
  tagline: "Photographs and short notes from walks, trips and ordinary days.",
  // Used by search engines and link previews.
  description: "A photo journal: pictures and short notes from walks, trips and ordinary days.",

  about: [
    "This is where I keep the photos I don't want to lose in my camera roll, with a few lines about where they were taken and what the day was like.",
    "Most of them are taken on a phone. A few are on an old film camera when I remember to bring it.",
  ],

  email: "",
  // Your Instagram username without the @, e.g. "yourname".
  instagram: "",

  // A thin bar at the top saying the entries are samples. Set to false when your own photos are in.
  showSampleNotice: true,
};
