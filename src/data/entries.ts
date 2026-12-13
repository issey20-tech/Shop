// Your journal entries. Edit, add or remove entries, then commit.
// The newest date shows first. Copy an existing entry block to add one.
//
// slug:     a unique short name with lowercase letters, numbers and dashes.
//           It becomes the web address, e.g. /entry/first-frost/
// date:     "YYYY-MM-DD"
// cover:    the photo shown on the home page and in link previews.
// blocks:   the entry itself, top to bottom. Each block is one of:
//             { text: "A paragraph." }
//             { photo: { ... } }               one photo, full width
//             { photos: [{ ... }, { ... }] }    two photos side by side
//
// A photo looks like:
//   { src: "/photos/first-frost-1.jpg", alt: "What's in the picture", caption: "Optional caption", shape: "landscape" }
// Upload the photo file to public/photos/ first.
// shape:    "landscape" (3:2, the default), "portrait" (4:5) or "square".
// alt:      a short description for people using screen readers. Always fill it in.
// Without src, the site draws a sample picture in the style named by `scene`.

export type Shape = "landscape" | "portrait" | "square";
export type Scene = "dawn" | "dusk" | "sea" | "forest" | "snow" | "city" | "desert";

export type Photo = {
  src?: string;
  alt: string;
  caption?: string;
  shape?: Shape;
  scene?: Scene;
};

export type Block = { text: string } | { photo: Photo } | { photos: [Photo, Photo] };

export type Entry = {
  slug: string;
  title: string;
  date: string;
  place?: string;
  summary: string;
  cover: Photo;
  blocks: Block[];
};

export const entries: Entry[] = [
  {
    slug: "first-frost",
    title: "First frost",
    date: "2026-11-29",
    place: "The back paddock",
    summary: "Up before the sun to catch the frost before it burned off.",
    cover: { alt: "Frosted grass under a pale morning sky", scene: "snow" },
    blocks: [
      { text: "The forecast said minus two, so I set an alarm for half past five and went out with a thermos and cold hands." },
      { photo: { alt: "Frosted grass under a pale morning sky", caption: "Ten minutes before sunrise.", scene: "snow" } },
      { text: "Everything was white for about forty minutes. Then the sun cleared the ridge and it was gone, as if it had never been there." },
      {
        photos: [
          { alt: "Frost on a fence wire", shape: "portrait", scene: "snow" },
          { alt: "The sun coming up over the ridge", shape: "portrait", scene: "dawn" },
        ],
      },
    ],
  },
  {
    slug: "night-walk",
    title: "A night walk through town",
    date: "2026-10-18",
    place: "City centre",
    summary: "Shop windows, wet streets and the last tram home.",
    cover: { alt: "City buildings lit up at night", scene: "city" },
    blocks: [
      { text: "It had rained all afternoon and stopped just after dark, which is the best time to walk around with a camera. Every surface reflects something." },
      { photo: { alt: "City buildings lit up at night", caption: "From the footbridge.", scene: "city" } },
      { text: "I walked the long way to the station and caught the last tram with about a minute to spare." },
    ],
  },
  {
    slug: "coast-week",
    title: "A week on the coast",
    date: "2026-09-06",
    place: "South coast",
    summary: "Seven days, one beach, and far too many photos of the same headland.",
    cover: { alt: "Calm sea under a wide sky", scene: "sea" },
    blocks: [
      { text: "We rented a small place two streets back from the water. I walked to the headland every morning and took more or less the same photo every day." },
      { photo: { alt: "Calm sea under a wide sky", caption: "Day one: flat calm.", scene: "sea" } },
      {
        photos: [
          { alt: "The headland at dusk", shape: "square", scene: "dusk" },
          { alt: "Waves on the rocks", shape: "square", scene: "sea" },
        ],
      },
      { text: "By day five the wind had changed and the sea was a completely different colour. Same headland, different place." },
      { photo: { alt: "The sea at sunset from the headland", caption: "Day seven: the last evening.", scene: "dusk" } },
    ],
  },
  {
    slug: "after-the-rain",
    title: "Forest after rain",
    date: "2026-07-12",
    place: "The ridge track",
    summary: "Everything dripping and very green.",
    cover: { alt: "Tall trees on a misty slope", scene: "forest" },
    blocks: [
      { text: "Three days of rain, then one clear morning. The track was mostly mud but the light through the trees made up for it." },
      { photo: { alt: "Tall trees on a misty slope", scene: "forest", shape: "portrait" } },
      { text: "Saw two lyrebirds and no other people." },
    ],
  },
  {
    slug: "desert-road",
    title: "The long road north",
    date: "2025-12-20",
    place: "Somewhere past the last town",
    summary: "Nine hours of driving, red dirt and a very big sky.",
    cover: { alt: "Red dunes under a hot sky", scene: "desert" },
    blocks: [
      { text: "We stopped every hour or so to stretch our legs, and every stop looked like a different planet." },
      { photo: { alt: "Red dunes under a hot sky", caption: "Around lunchtime, 41 degrees.", scene: "desert" } },
      {
        photos: [
          { alt: "The road disappearing into the distance", shape: "portrait", scene: "desert" },
          { alt: "Sunset over the plain", shape: "portrait", scene: "dusk" },
        ],
      },
    ],
  },
  {
    slug: "early-start",
    title: "An early start",
    date: "2025-10-04",
    place: "Lookout on the hill",
    summary: "The first entry: a sunrise from the lookout behind the house.",
    cover: { alt: "Sunrise over rolling hills", scene: "dawn" },
    blocks: [
      { text: "I've meant to keep a journal of photos for years. This is the start of it." },
      { photo: { alt: "Sunrise over rolling hills", caption: "6:04 am.", scene: "dawn" } },
    ],
  },
];
