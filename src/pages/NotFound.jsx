import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function NotFound() {
  useDocumentMeta({
    title: "Page not found — Wall Street Telugu",
    description: "This page is not part of the Wall Street Telugu website.",
    robots: "noindex",
  });

  return (
    <section className="px-5 py-36 md:py-48">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-5xl text-white">This page is not on the desk.</h1>
      <Link to="/" className="mt-8 inline-flex text-sm tracking-[0.16em] text-gold uppercase">
        Return home
      </Link>
    </section>
  );
}
