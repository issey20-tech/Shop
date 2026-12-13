// Journal settings. Change these to your own details.
// Everything here shows on the public site, so only put in what you're happy for anyone to see.

export type SiteConfig = {
  name: string;
  author: string;
  tagline: string;
  description: string;
  // Paragraphs for the About page.
  about: string[];
  // Optional photo beside the About text. The file goes in photos/ like any other.
  aboutPhoto?: { src: string; alt: string };
  // Optional ways to reach you. Leave any of them empty ("") to hide it.
  email: string;
  instagram: string;
  showSampleNotice: boolean;
};

export const site: SiteConfig = {
  name: "Field Notes",
  author: "Ibrahim",
  // One line under the journal's name on the home page.
  tagline: "Photos and short notes from my trips.",
  // Used by search engines and link previews.
  description: "Ibrahim's photo journal: photos and short notes from trips.",

  about: [
    "I'm Ibrahim. This is where I keep photos and a few notes from my trips, starting with the trek to Annapurna Base Camp in Nepal.",
  ],

  aboutPhoto: {
    src: "/photos/abc-machapuchare.jpg",
    alt: "Ibrahim in a red vest and blue beanie on the trail, with the snowy peak of Machapuchare behind him",
  },

  email: "",
  // Your Instagram username without the @, e.g. "yourname".
  instagram: "",

  // A thin bar at the top saying the entries are samples. Set to false when your own photos are in.
  showSampleNotice: false,
};
