export function SectionHeading({ eyebrow, title, lede, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-4 text-4xl text-white md:text-5xl">{title}</h2>
      {lede && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{lede}</p>}
    </div>
  );
}
