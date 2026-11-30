import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function Lightbox({ images, index, onClose, onChange }) {
  const closeRef = useRef(null);
  const current = index == null ? null : images[index];

  useEffect(() => {
    if (index == null) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((index + 1) % images.length);
      if (event.key === "ArrowLeft") onChange((index - 1 + images.length) % images.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, images.length, onClose, onChange]);

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 grid h-11 w-11 place-items-center border border-white/20 text-white"
        aria-label="Close image preview"
      >
        <X size={18} />
      </button>
      <button
        type="button"
        onClick={() => onChange((index - 1 + images.length) % images.length)}
        className="absolute left-3 grid h-11 w-11 place-items-center border border-white/20 text-white md:left-6"
        aria-label="Previous image"
      >
        <ChevronLeft size={18} />
      </button>
      <figure className="max-h-[82vh] w-full max-w-5xl">
        <img src={current.src} alt={current.alt} className="max-h-[72vh] w-full object-contain" />
        <figcaption className="mt-4 text-center text-sm text-muted">{current.caption}</figcaption>
      </figure>
      <button
        type="button"
        onClick={() => onChange((index + 1) % images.length)}
        className="absolute right-3 grid h-11 w-11 place-items-center border border-white/20 text-white md:right-6"
        aria-label="Next image"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
