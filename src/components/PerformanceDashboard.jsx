import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Link } from "react-router-dom";
import { performance, sampleShapes } from "../data/performance";
import { historicalClaim, performanceDisclaimer } from "../data/site";
import { media } from "../data/media";
import { Container } from "./Container";
import { ImageGallery } from "./ImageGallery";
import { SectionHeading } from "./SectionHeading";

export function PerformanceDashboard({ variant = "preview" }) {
  const usingClient = performance.mode === "client" && performance.series.length > 0;
  const [shape, setShape] = useState("A");
  const data = usingClient ? performance.series : sampleShapes[shape];

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="07 — Performance"
          title="Historical performance."
          lede={
            usingClient
              ? "Finished trades, shown as they were recorded. Past performance is not a forecast."
              : "A view of the performance desk. Past performance is not a forecast."
          }
        />
        <div className="mt-12 border border-white/10 bg-panel">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-white/30" />
              <p className="text-[11px] tracking-[0.22em] text-white uppercase">
                {usingClient ? "Recorded series" : "Overview"}
              </p>
            </div>
            {!usingClient && (
              <div className="flex gap-2" role="group" aria-label="Chart view">
                {["A", "B"].map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setShape(key)}
                    aria-pressed={shape === key}
                    className={`px-3 py-2 text-[11px] tracking-[0.16em] uppercase ${
                      shape === key ? "bg-gold text-ink" : "border border-white/15 text-muted"
                    }`}
                  >
                    View {key}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="grid lg:grid-cols-[240px_1fr]">
            <aside className="grid gap-6 border-b border-white/10 p-5 lg:border-r lg:border-b-0">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Structured records</p>
                <p className="mt-2 font-display text-3xl text-white">{performance.records.length}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Verified series</p>
                <p className="mt-2 font-display text-3xl text-white">{usingClient ? "Review" : "No"}</p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.18em] text-muted uppercase">Client-reported range</p>
                <p className="mt-2 text-sm leading-relaxed text-gold-soft">$10,000 to $67,000</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">Unverified historical examples. Not plotted on the chart.</p>
              </div>
            </aside>
            <div className="p-4 md:p-6">
              <div className="h-72" role="img" aria-label={usingClient ? "Recorded performance chart" : "Performance overview"}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: "#A7B0BD", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#A7B0BD", fontSize: 12 }} axisLine={false} tickLine={false} width={36} />
                    <Tooltip
                      contentStyle={{
                        background: "#10151D",
                        border: "1px solid rgba(255,255,255,0.12)",
                        borderRadius: 0,
                      }}
                      labelStyle={{ color: "#fff" }}
                      itemStyle={{ color: "#F2D49A" }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#D6AE62" fill="rgba(214,174,98,0.16)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-xs text-muted">
                {usingClient
                  ? "Axis values are the client-supplied series."
                  : "Past performance is not a forecast."}
              </p>
            </div>
          </div>
        </div>
        {variant === "full" && (
          <>
            <div className="mt-8 overflow-x-auto border border-white/10">
              <table className="w-full min-w-[640px] text-left text-sm">
                <caption className="border-b border-white/10 px-4 py-3 text-left text-[11px] tracking-[0.18em] text-muted uppercase">
                  Trade records
                </caption>
                <thead className="text-[11px] tracking-[0.16em] text-muted uppercase">
                  <tr>
                    {["Date", "Market", "Outcome", "Source", "Status"].map((heading) => (
                      <th key={heading} className="px-4 py-3 font-medium">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {performance.records.length === 0 ? (
                    <tr className="border-t border-white/10">
                      <td colSpan={5} className="px-4 py-8 text-muted">
                        Recorded trades will be listed here.
                      </td>
                    </tr>
                  ) : (
                    performance.records.map((record) => (
                      <tr key={record.id} className="border-t border-white/10 text-white">
                        <td className="px-4 py-3">{record.date}</td>
                        <td className="px-4 py-3">{record.market}</td>
                        <td className="px-4 py-3">{record.outcome}</td>
                        <td className="px-4 py-3 text-muted">{record.source}</td>
                        <td className="px-4 py-3">{record.verified ? "Verified" : "Unverified client record"}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="mt-10">
              <h3 className="text-2xl text-white">Screenshot gallery</h3>
              <p className="mt-3 max-w-2xl text-sm text-muted">{historicalClaim}</p>
              <div className="mt-6">
                <ImageGallery images={media.trading} />
              </div>
            </div>
          </>
        )}
        <aside className="mt-8 border border-white/10 px-5 py-4 text-sm leading-relaxed text-muted">
          {performanceDisclaimer}
        </aside>
        {variant === "preview" && (
          <Link
            to="/performance"
            className="mt-6 inline-flex text-[12px] font-semibold tracking-[0.16em] text-gold uppercase"
          >
            Open the full performance desk
          </Link>
        )}
      </Container>
    </section>
  );
}
