"use client";

import Image, { getImageProps } from "next/image";
import type { ViewerPhoto } from "./Lightbox";

// The journal's custom Next image loader runs on the client.
export function MountainCover({ dv, cover, sunrise }: { dv: boolean; cover: ViewerPhoto; sunrise: ViewerPhoto }) {
  const portrait = getImageProps({ alt: sunrise.alt, src: sunrise.src, fill: true, sizes: "100vw" });
  // Both crops show the Annapurna massif. The portrait frame leaves the summit clear of the title.
  return <picture>
    <source media="(max-aspect-ratio: 1/1)" srcSet={portrait.props.srcSet} sizes="(max-aspect-ratio: 9/16) 57vh, 100vw" />
    <Image src={cover.src} alt={dv ? "ނޭޕާލްގެ އަންނަޕޫރުނާ ފަރުބަދަތައް" : "The snow-covered Annapurna range in Nepal"}
      fill loading="eager" fetchPriority="high" sizes="(max-aspect-ratio: 4/3) 134vh, 100vw" />
  </picture>;
}
