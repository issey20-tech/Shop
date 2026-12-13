// Your journal entries. Edit, add or remove entries, then commit.
// The newest date shows first. Copy an existing entry block to add one.
//
// slug:     a unique short name with lowercase letters, numbers and dashes.
//           It becomes the web address, e.g. /entry/annapurna-base-camp/
// date:     "YYYY-MM-DD", or "YYYY-MM" to show just the month and year.
// cover:    the full-screen photo at the top of the entry and on the home page.
// blocks:   the entry itself, top to bottom. Each block is one of:
//             { text: "A paragraph." }
//             { photo: { ... } }               one photo
//             { photos: [{ ... }, { ... }] }    two photos side by side
//
// A photo looks like:
//   { src: "/photos/my-photo.jpg", alt: "What's in the picture", caption: "Optional caption" }
// Put the photo file in the photos/ folder first.
// The story shows each photo full screen while the text scrolls over it. On phones,
// landscape photos are cropped to fill the screen (they're also shown whole at the end).
// alt:      a short description for people using screen readers. Always fill it in.
// focus:    optional: which part to keep when the screen crops the photo,
//           e.g. "60% 50%" (across, down). Default "50% 50%", the middle.
// Text blocks scroll over the photo that comes after them.

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  focus?: string;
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
    slug: "annapurna-base-camp",
    title: "Island to the Mountains",
    date: "2026-11",
    place: "Annapurna Sanctuary, Nepal",
    summary: "The trek to Annapurna Base Camp: into the Annapurna Sanctuary, up to Mirror Lake, and sunrise on Annapurna.",
    cover: { src: "/photos/abc-stone-walls.jpg", focus: "62% 60%", alt: "Ibrahim standing between two old stone walls below a huge snow-covered mountain" },
    blocks: [
      {
        photo: {
          src: "/photos/abc-machapuchare.jpg", focus: "48% 50%",
          alt: "Ibrahim in a red vest and blue beanie on the trail, with the snowy peak of Machapuchare behind him",
          caption: "Machapuchare, the Fishtail, from the trail.",
        },
      },
      { text: "The last part of the trek climbs into the Annapurna Sanctuary, a ring of snow-covered peaks with base camp at the bottom." },
      {
        photo: {
          src: "/photos/abc-mirror-lake.jpg", focus: "56% 50%",
          alt: "Ibrahim with his hands behind his head next to the Annapurna Sanctuary Mirror Lake sign, with a prayer wheel and snowy mountains behind",
          caption: "Mirror Lake (Tolyong), 3,980 m.",
        },
      },
      {
        photos: [
          {
            src: "/photos/abc-stone-walls.jpg",
            alt: "Ibrahim standing between two old stone walls below a huge snow-covered mountain",
            caption: "Old stone walls in the sanctuary.",
          },
          {
            src: "/photos/abc-resting.jpg", focus: "57% 50%",
            alt: "Ibrahim lying back in dry golden grass in the sun, eyes closed, next to his backpack",
            caption: "A rest in the sun.",
          },
        ],
      },
      {
        photo: {
          src: "/photos/abc-group.jpg", focus: "40% 50%",
          alt: "A group selfie of seven trekkers smiling and making peace signs on the trail, with a snowy mountain behind",
          caption: "The group.",
        },
      },
      { text: "Up early at base camp to watch the first sun reach the top of the mountains." },
      {
        photos: [
          {
            src: "/photos/abc-sunrise.jpg",
            alt: "The top of a huge snowy mountain wall glowing gold at sunrise under a blue sky",
          },
          {
            src: "/photos/abc-sunrise-two.jpg",
            alt: "Two trekkers in warm blue jackets standing in front of the mountains glowing gold at sunrise",
          },
        ],
      },
      {
        photo: {
          src: "/photos/abc-cloud.jpg", focus: "45% 50%",
          alt: "A selfie in a blue jacket and striped scarf among large grey rocks, with cloud coming in behind",
          caption: "Cloud coming in over the rocks.",
        },
      },
    ],
  },
  {
    slug: "maldives-and-sri-lanka",
    title: "Maldives to Sri Lanka",
    date: "2025-12",
    place: "Hulhumalé, Maldives · Colombo, Sri Lanka",
    summary: "Shafy's trip in December 2025: Central Park in Hulhumalé, then Colombo by tuk-tuk, the beach and the railway line, and a day at Dehiwala Zoo feeding an elephant and the macaws.",
    cover: { src: "/photos/zoo-elephant.jpg", focus: "55% 50%", alt: "Shafy filming on a phone while holding out sugar cane to an elephant's curled trunk" },
    blocks: [
      { text: "The trip started in the Maldives, on Hulhumalé." },
      {
        photo: {
          src: "/photos/mv-central-park.jpg", focus: "25% 50%",
          alt: "Shafy standing at a wooden fence above the Central Park sign in Hulhumalé, with a tall building under construction behind",
          caption: "Central Park, Hulhumalé.",
        },
      },
      {
        photo: {
          src: "/photos/mv-airport.jpg", focus: "55% 50%",
          alt: "Shafy waiting with a suitcase in the queue for immigration at Velana International Airport",
          caption: "Immigration at Velana International Airport.",
        },
      },
      { text: "Then on to Sri Lanka." },
      {
        photo: {
          src: "/photos/lk-arrival.jpg",
          alt: "Shafy standing at night under a long lit-up covered walkway, next to a blue suitcase and an orange suitcase",
          caption: "Two suitcases, late at night.",
        },
      },
      {
        photo: {
          src: "/photos/lk-ordering.jpg",
          alt: "Shafy, hand on forehead, studying a menu while a waiter stands ready to take the order",
          caption: "Deciding what to order.",
        },
      },
      {
        photo: {
          src: "/photos/lk-tuk-tuk.jpg",
          alt: "The view through the windscreen of a red tuk-tuk, looking at the colourful tiled Spa Ceylon building across the road",
          caption: "By tuk-tuk through Colombo.",
        },
      },
      {
        photo: {
          src: "/photos/lk-beach.jpg",
          alt: "Shafy on a sandy beach checking a phone, with the sea and grey clouds behind",
          caption: "On the beach.",
        },
      },
      {
        photo: {
          src: "/photos/lk-railway.jpg",
          alt: "Shafy standing between railway tracks lined with trees, beside a road",
          caption: "Along the railway line.",
        },
      },
      { text: "A day at Dehiwala Zoo, Sri Lanka's national zoo, just south of Colombo." },
      {
        photo: {
          src: "/photos/zoo-sign.jpg",
          alt: "Shafy standing in front of the green Dehiwala Zoo Sri Lanka sign, with its Sinhala and Tamil lettering",
          caption: "The entrance.",
        },
      },
      {
        photo: {
          src: "/photos/zoo-through-the-trees.jpg", focus: "62% 50%",
          alt: "Shafy, seen from behind, photographing a large animal through a screen of trees",
          caption: "Looking through the trees.",
        },
      },
      { text: "Some of the animals could be fed by hand." },
      {
        photo: {
          src: "/photos/zoo-elephant.jpg",
          alt: "Shafy filming on a phone while holding out sugar cane to an elephant's curled trunk",
          caption: "Sugar cane for an elephant.",
        },
      },
      {
        photo: {
          src: "/photos/zoo-macaw-hand.jpg", focus: "65% 40%",
          alt: "An outstretched hand reaching up towards a red macaw on a branch",
          caption: "A macaw comes in close.",
        },
      },
      {
        photo: {
          src: "/photos/zoo-macaws.jpg", focus: "58% 50%",
          alt: "Shafy holding up food to two red macaws perched on a branch",
          caption: "Feeding the macaws.",
        },
      },
      {
        photo: {
          src: "/photos/zoo-kangaroo.jpg", focus: "72% 50%",
          alt: "Shafy looking back over one shoulder at the camera, with a kangaroo standing in the enclosure behind",
          caption: "A kangaroo behind the fence.",
        },
      },
      {
        photo: {
          src: "/photos/zoo-sign-close.jpg", focus: "57% 50%",
          alt: "Shafy standing in front of the zoo's green wall and garden bed, below the words Sri Lanka",
        },
      },
      { text: "Back at the hotel." },
      {
        photo: {
          src: "/photos/lk-pool.jpg",
          alt: "Shafy smiling in a long blue hotel swimming pool",
          caption: "The hotel pool.",
        },
      },
      {
        photo: {
          src: "/photos/lk-dinner.jpg",
          alt: "Shafy at a table in a bright yellow restaurant with hanging lights and a Christmas tree, looking up from a menu",
          caption: "Dinner, with a Christmas tree.",
        },
      },
    ],
  },
];
