import Image from "next/image";
import { photoInfo, type Photo } from "@/lib/journal";

// A photo at its own shape, uncropped, with a blurred preview while it loads.
export function Img({
  photo,
  sizes,
  priority = false,
  className = "",
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const { width, height, blur } = photoInfo(photo.src);
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={width}
      height={height}
      sizes={sizes}
      placeholder="blur"
      blurDataURL={blur}
      preload={priority}
      className={`block h-auto w-full ${className}`}
    />
  );
}

// A photo that fills its box, cropping the edges if it must. Used for covers.
export function CoverImg({ photo, sizes, priority = false }: { photo: Photo; sizes: string; priority?: boolean }) {
  const { blur } = photoInfo(photo.src);
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      placeholder="blur"
      blurDataURL={blur}
      preload={priority}
      className="object-cover"
      style={{ objectPosition: photo.focus ?? "50% 50%" }}
    />
  );
}

export function ratio(photo: Photo): number {
  const { width, height } = photoInfo(photo.src);
  return width / height;
}
