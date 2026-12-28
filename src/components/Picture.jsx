import React from "react";
import imageSizes from "../data/imageSizes.json";

/**
 * Responsive image. Every `/name.webp` in imageSizes.json also has a 640px
 * `/name-640.webp`, so small cards do not download the full-size file.
 * `sizes` is the CSS width the image is shown at.
 */
export default function Picture({ src, alt, sizes, eager = false, ...rest }) {
  const [width, height] = imageSizes[src] || [];

  return (
    <img
      {...rest}
      src={src}
      srcSet={
        width
          ? `${src.replace(".webp", "-640.webp")} 640w, ${src} ${width}w`
          : undefined
      }
      sizes={width ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
