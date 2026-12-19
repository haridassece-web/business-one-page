import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight, X } from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import { PORTFOLIO_PROJECTS, PortfolioItem } from "../data/portfolioData";

export default function PortfolioPage() {
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  return (
    <Section surface="navy" divider={false}>
      <SectionHeader
        eyebrow="Selected Case Studies"
        title={
          <>
            Live <span className="text-cyan-400">Client Portfolio</span>
          </>
        }
        subtitle="Explore deployed web applications, dashboards, and business portals built by Nexus Creative."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_PROJECTS.map((item) => (
          <Card
            key={item.id}
            variant="elevated"
            padding="none"
            interactive
            className="overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] bg-[#04091a] overflow-hidden border-b border-blue-500/20">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-cyan-400 mb-1">
                  {item.category}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-1">{item.name}</h3>
                <p className="text-xs text-blue-300 mb-2">{item.company}</p>
                <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-blue-500/15">
                {item.metrics && (
                  <div className="text-xs font-semibold text-emerald-300">{item.metrics}</div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/25 hover:bg-blue-600/40 border border-blue-400/30 text-xs font-semibold text-white"
                  >
                    <span>Visit Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Case Study Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-2xl bg-[#071128] border border-cyan-400/40 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#04091a] border-b border-blue-500/25 flex items-center justify-between">
              <div>
                <div className="text-xs font-mono-code text-cyan-400">{selected.category}</div>
                <h3 className="font-display text-xl font-bold text-white">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full rounded-xl border border-blue-500/25"
              />
              <p className="text-sm text-slate-300 leading-relaxed">{selected.description}</p>
              <div className="text-xs text-slate-400">
                <strong className="text-white">Tech Stack:</strong> {selected.technology}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-blue-500/20">
                <Link
                  to={`/contact?service=${encodeURIComponent(`Similar to ${selected.name}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold"
                >
                  <span>Build Similar Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 border border-blue-400/30 text-cyan-300 text-xs font-semibold"
                >
                  <span>Open Live Deployment</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
