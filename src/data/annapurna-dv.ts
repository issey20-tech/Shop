import type { Entry, Photo } from "./entries";

// Reuse the original photo order, crops and filenames in both editions.
const descriptions: Record<string, Pick<Photo, "alt" | "caption">> = {
  "/photos/abc-machapuchare.jpg": {
    alt: "ރަތް ޖެކެޓެއްލާފައި ނޫ ޓޮޕިއެއް ލާފައި އިބްރާހީމް މަގުމަތީ ހުރެފައި. ފަހަތުން ބަރަފުން ފޮރުވިފައިވާ މަޗަޕުޗަރޭ ފެނޭ.",
    caption: "މަގުމަތިން ފެންނަ މަޗަޕުޗަރޭ.",
  },
  "/photos/abc-mirror-lake.jpg": {
    alt: "މިރަރ ލޭކްގެ ބޯޑު ކައިރީ އިބްރާހީމް ބޮލުގެ ފަހަތަށް ދެއަތް ލައިގެން ހުރެފައި.",
    caption: "މިރަރ ލޭކް (ޓޮލްޔޮންގް)، 3,980 މީޓަރު.",
  },
  "/photos/abc-stone-walls.jpg": {
    alt: "ބަރަފުން ފޮރުވިފައިވާ ފަރުބަދައެއްގެ ތިރީގައި ދެ ހިލަފާރު ދެމެދު އިބްރާހީމް ހުރެފައި.",
    caption: "އަންނަޕޫރުނާ ސެންކްޗުއަރީގެ ބާވެފައިވާ ހިލަފާރުތައް.",
  },
  "/photos/abc-resting.jpg": {
    alt: "އިބްރާހީމް ދެލޯ މަރާފައި އަވި އެޅޭ ވިނަގަނޑުގައި ބޭގު ކައިރީ އޮވެފައި.",
    caption: "އަވީގައި މަޑުކޮށް އަރާމުކުރަން.",
  },
  "/photos/abc-group.jpg": {
    alt: "ފަރުބަދައެއް ފަހަތުން ފެންނަހެން މަގުމަތީ ހަތް މީހުން ހީލާފައި ނެގި ސެލްފީއެއް.",
    caption: "އެކުގައި ދަތުރުކުރި މީހުން.",
  },
  "/photos/abc-sunrise.jpg": {
    alt: "އިރުއަރާ ވަގުތު ފަރުބަދައިގެ މަތީ ބަރަފުގައި ރަންކުލައިގެ އަލި އެޅިފައި.",
    caption: "އަންނަޕޫރުނާއަށް އެޅޭ ފުރަތަމަ އަވި.",
  },
  "/photos/abc-sunrise-two.jpg": {
    alt: "ނޫ ޖެކެޓު ލާފައި ދެމީހުން ހުރެފައި. ފަހަތުން އަވި އެޅިފައިވާ ފަރުބަދަތައް ފެނޭ.",
    caption: "އިރުއަރާ ވަގުތު ބޭސް ކޭމްޕުގައި.",
  },
  "/photos/abc-cloud.jpg": {
    alt: "ނޫ ޖެކެޓެއްލާފައި ކަރުގައި ސްކާފެއް އަޅާފައި އިބްރާހީމް ހިލަތަކުގެ ތެރޭގައި ހުރެފައި. ފަހަތުން ވިލާތައް ފެނޭ.",
    caption: "ހިލަތަކުގެ މަތިން ވިލާތައް އަންނަނީ.",
  },
};

const translate = (photo: Photo) => ({ ...photo, ...descriptions[photo.src] });

export function annapurnaDhivehi(entry: Entry): Entry {
  const paragraphs = [
    "ދަތުރުގެ ފަހުބައިގައި އަރާން ޖެހެނީ އަންނަޕޫރުނާ ސެންކްޗުއަރީއަށް. ބޭސް ކޭމްޕުގެ ވަށައިގެން ހުރީ ބަރަފުން ފޮރުވިފައިވާ ފަރުބަދަތަކެއް.",
    "ފަރުބަދަތަކުގެ މަތިއަށް ފުރަތަމަ އަވި އެޅޭ މަންޒަރު ބަލަން ބޭސް ކޭމްޕުގައި ހެނދުނު ކުރުން ހޭލެވުނު.",
  ];
  let index = 0;
  return {
    ...entry,
    title: "ރަށުން ފަރުބަދަތަކަށް",
    place: "އަންނަޕޫރުނާ ސެންކްޗުއަރީ، ނޭޕާލް",
    summary: "ނޭޕާލްގެ އަންނަޕޫރުނާ ބޭސް ކޭމްޕަށް ކުރި ދަތުރު، މިރަރ ލޭކާއި ފަރުބަދަތަކުގެ މަތިން އިރުއަރާ މަންޒަރު.",
    cover: translate(entry.cover),
    blocks: entry.blocks.map(block => {
      if ("text" in block) return { text: paragraphs[index++] };
      if ("photo" in block) return { photo: translate(block.photo) };
      return { photos: [translate(block.photos[0]), translate(block.photos[1])] };
    }),
  };
}
