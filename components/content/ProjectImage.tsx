import { imagePath, type ContentImage } from "@/lib/content/reader";
export function ProjectImage({
  image,
  mobile,
  priority = false,
}: {
  image: ContentImage;
  mobile?: ContentImage | null;
  priority?: boolean;
}) {
  return (
    <picture>
      <source
        media="(max-width:600px)"
        srcSet={imagePath(mobile || image, "mobile")}
      />
      {/* Reviewed CMS derivatives are delivered directly; originals remain private. */}
      <img
        src={imagePath(image)}
        alt={image.alt}
        width={1440}
        height={1000}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}
