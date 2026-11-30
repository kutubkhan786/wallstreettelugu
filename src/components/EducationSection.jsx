import { Link } from "react-router-dom";
import { articles } from "../data/education";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { VideoLibrary } from "./VideoLibrary";

const levels = ["Beginner", "Intermediate", "Advanced"];

function ArticleCard({ article }) {
  return (
    <Link
      to={`/education/${article.slug}`}
      className="flex h-full flex-col border border-white/10 bg-panel p-6 transition hover:border-gold/40"
    >
      <p className="text-[11px] tracking-[0.18em] text-gold uppercase">
        {article.level} · {article.minutes} min
      </p>
      <h3 className="mt-4 text-xl text-white">{article.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{article.summary}</p>
      <span className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-gold-soft uppercase">
        Read the guide
      </span>
    </Link>
  );
}

export function EducationSection({ mode = "preview" }) {
  const visible = mode === "preview" ? articles.slice(0, 3) : articles;

  return (
    <section className="bg-ink-2 py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="10 — Education"
          title="Study the market before you size a trade."
          lede="Beginner mechanics, the trading sessions, and how to think about risk."
        />
        {mode === "full" ? (
          <div className="mt-14 space-y-12">
            {levels.map((level) => (
              <div key={level}>
                <h3 className="text-sm tracking-[0.2em] text-gold uppercase">{level}</h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {articles
                    .filter((article) => article.level === level)
                    .map((article) => (
                      <ArticleCard key={article.slug} article={article} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {visible.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
        {mode === "preview" && (
          <Link
            to="/education"
            className="mt-8 inline-flex text-[12px] font-semibold tracking-[0.16em] text-gold uppercase"
          >
            Start learning
          </Link>
        )}
        {mode === "full" && (
          <div className="mt-14 border border-white/10 p-6 md:p-8">
            <VideoLibrary />
          </div>
        )}
      </Container>
    </section>
  );
}
