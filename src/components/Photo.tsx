import Image from "next/image";
import { shapeSize, type Photo as PhotoType } from "@/lib/journal";
import { SampleScene } from "@/components/SampleScene";

const aspect = {
  landscape: "aspect-[3/2]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

// The picture alone, filling its box: your photo if it has a `src`, otherwise a drawn sample.
export function PhotoImage({ photo, sizes, priority = false }: { photo: PhotoType; sizes: string; priority?: boolean }) {
  if (photo.src) {
    const { width, height } = shapeSize[photo.shape ?? "landscape"];
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        width={width}
        height={height}
        sizes={sizes}
        preload={priority}
        className="block h-full w-full object-cover"
      />
    );
  }
  return <SampleScene scene={photo.scene} label={photo.alt} />;
}

// A photo with its caption, as it appears inside an entry.
export function Photo({
  photo,
  sizes = "(min-width: 1100px) 1050px, 100vw",
  shape,
  priority,
}: {
  photo: PhotoType;
  sizes?: string;
  shape?: PhotoType["shape"];
  priority?: boolean;
}) {
  return (
    <figure>
      <div className={`overflow-hidden bg-soft ${aspect[shape ?? photo.shape ?? "landscape"]}`}>
        <PhotoImage photo={photo} sizes={sizes} priority={priority} />
      </div>
      {photo.caption && <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>}
    </figure>
  );
}
