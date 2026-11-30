export function Portrait({ image, priority = false, eyebrow = "Trader portrait" }) {
  return (
    <figure className="border border-white/10 bg-panel">
      <div className="portrait-stage aspect-[4/5]">
        <img
          src={image.src}
          alt={image.alt}
          width="900"
          height="1125"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="portrait-photo h-full w-full object-cover object-center"
        />
        <span className="portrait-shade" aria-hidden="true" />
        <span className="portrait-sheen" aria-hidden="true" />
        <span className="portrait-rule" aria-hidden="true" />
      </div>
      <figcaption className="flex items-center justify-between border-t border-white/10 px-4 py-3 text-[10px] tracking-[0.18em] text-muted uppercase">
        <span>{eyebrow}</span>
        <span>{image.caption}</span>
      </figcaption>
    </figure>
  );
}
