import { useState } from "react";
import { Lightbox } from "./Lightbox";

export function ImageGallery({ images }) {
  const [index, setIndex] = useState(null);

  if (!images?.length) return null;

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((image, imageIndex) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setIndex(imageIndex)}
              className="block w-full border border-white/10 bg-panel text-left transition hover:border-gold/40"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full bg-ink object-contain sm:aspect-[16/10]"
              />
              <span className="block px-4 py-3 text-xs tracking-wide text-muted">{image.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
