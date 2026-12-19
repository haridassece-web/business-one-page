import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import { INDUSTRIES_DATA } from "../data/siteConfig";
import { SECTOR_TEMPLATES } from "../data/billingSectorsData";

export default function IndustriesPage() {
  const [sectorQuery, setSectorQuery] = useState("");

  const allSectors = Object.values(SECTOR_TEMPLATES);
  const filteredSectors = allSectors.filter(
    (s) =>
      s.name.toLowerCase().includes(sectorQuery.toLowerCase()) ||
      s.sector.toLowerCase().includes(sectorQuery.toLowerCase())
  );

  return (
    <>
      <Section surface="navy">
        <SectionHeader
          eyebrow="Industries We Power"
          title={
            <>
              Tailored Digital &amp; IT Solutions for{" "}
              <span className="text-cyan-400">Every Sector</span>
            </>
          }
          subtitle="From multi-floor corporate offices and logistics hubs to retail supermarkets, clinics, and educational campuses."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_DATA.map((ind) => (
            <Card key={ind.id} variant="elevated" padding="md" interactive className="flex flex-col justify-between">
              <div>
                <div className="text-3xl mb-3">{ind.icon}</div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{ind.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{ind.summary}</p>
                <ul className="space-y-2 mb-5">
                  {ind.solutions.map((sol) => (
                    <li key={sol} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/contact?service=${encodeURIComponent(ind.name)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 pt-3 border-t border-blue-500/15"
              >
                Request Industry Quote <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 60+ Billing Sectors */}
      <Section surface="deep" divider={false}>
        <SectionHeader
          eyebrow="60+ Billing Templates"
          title="Supported GST &amp; POS Business Categories"
          subtitle="Search our ready-to-use sector templates built inside the Nexus Billing & Invoice Hub."
        />

        <div className="max-w-md mx-auto mb-8 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={sectorQuery}
            onChange={(e) => setSectorQuery(e.target.value)}
            placeholder="Filter sectors (e.g. Pharmacy, Grocery, Salon)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#071128] border border-blue-500/30 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filteredSectors.map((sector) => (
            <Link
              key={sector.code}
              to="/products"
              className="p-3 rounded-xl bg-[#071128] border border-blue-500/20 hover:border-cyan-400/50 transition-all text-left"
            >
              <div className="text-[10px] font-mono-code uppercase text-cyan-400 mb-1">
                {sector.sector}
              </div>
              <div className="text-xs font-semibold text-white line-clamp-2">{sector.name}</div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
