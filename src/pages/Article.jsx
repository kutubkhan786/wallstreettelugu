import { Link, useParams } from "react-router-dom";
import { Container } from "../components/Container";
import { articles, getArticle } from "../data/education";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function Article() {
  const { slug } = useParams();
  const article = getArticle(slug);

  useDocumentMeta({
    title: article ? `${article.title} — Wall Street Telugu` : "Guide not found — Wall Street Telugu",
    description: article?.summary || "This education guide is not on the Wall Street Telugu site.",
    robots: article ? "index,follow" : "noindex",
  });

  if (!article) {
    return (
      <section className="px-5 py-36">
        <h1 className="text-4xl text-white">This guide is not published.</h1>
        <Link to="/education" className="mt-6 inline-flex text-sm text-gold">
          Back to education
        </Link>
      </section>
    );
  }

  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <article className="pt-28 pb-20 md:pt-36">
      <Container>
        <p className="eyebrow">
          {article.level} · {article.minutes} min read
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl text-white md:text-6xl">{article.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{article.summary}</p>
        <div className="prose-wst mt-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <p>
            This is general education, not a personal recommendation. Read the{" "}
            <Link to="/risk">risk disclosure</Link> before committing capital.
          </p>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8">
          <h2 className="text-2xl text-white">Continue</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/education/${item.slug}`}
                  className="block border border-white/10 p-4 text-sm text-white hover:border-gold/40"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </article>
  );
}
