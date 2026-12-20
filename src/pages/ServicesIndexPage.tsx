import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  TrendingUp,
  Network,
  ShieldAlert,
  Cctv,
  Cable,
  Cpu,
} from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import { SIX_SERVICE_PAGES } from "../data/siteConfig";
import { SERVICES_CATEGORIES } from "../data/servicesData";
import NetworkInfrastructureSection from "../components/NetworkInfrastructureSection";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-development": Code2,
  "digital-marketing": TrendingUp,
  "network-routing-switching": Network,
  "cybersecurity-firewalls": ShieldAlert,
  "cctv-surveillance": Cctv,
  "structured-cabling-amc": Cable,
};

export default function ServicesIndexPage() {
  const navigate = useNavigate();

  return (
    <>
      <Section surface="navy">
        <SectionHeader
          eyebrow="6 Core Service Pages"
          title={
            <>
              Specialized <span className="text-cyan-400">Technology &amp; IT Services</span>
            </>
          }
          subtitle="Click any of our six dedicated service divisions below for full technical specifications, deliverables, and FAQs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SIX_SERVICE_PAGES.map((svc) => {
            const Icon = SERVICE_ICONS[svc.slug] || Cpu;
            return (
              <Card key={svc.slug} variant="elevated" padding="md" interactive className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#2563EB]/20 border border-[#22D3EE]/35 flex items-center justify-center text-[#22D3EE]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-emerald-300">{svc.heroMetric}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{svc.description}</p>
                <ul className="space-y-1.5 mb-5">
                  {svc.deliverables.slice(0, 3).map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/services/${svc.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] hover:text-white pt-3 border-t border-[#2563EB]/20"
              >
                Open Service Details <ArrowRight className="w-4 h-4" />
              </Link>
            </Card>
            );
          })}
        </div>
      </Section>

      {/* Existing Interactive Network Infrastructure Module */}
      <NetworkInfrastructureSection
        onRequestSiteSurvey={() => navigate("/contact?service=On-Site+Network+Survey")}
        onGetProjectQuote={() => navigate("/contact?service=Network+Infrastructure")}
        onAnnualMaintenance={() => navigate("/contact?service=IT+AMC+Support")}
        onSelectService={(svcName) =>
          navigate(`/contact?service=${encodeURIComponent(svcName)}`)
        }
      />

      {/* Full Service Directory */}
      <Section surface="deep" divider={false}>
        <SectionHeader
          eyebrow="Complete Capabilities"
          title="Digital &amp; Software Directory"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES_CATEGORIES.map((cat) => (
            <Card key={cat.id} variant="default" padding="md">
              <div className="text-2xl mb-2">{cat.icon}</div>
              <h3 className="font-display text-base font-bold text-white mb-1">{cat.name}</h3>
              <p className="text-xs text-slate-400 mb-3">{cat.shortDesc}</p>
              <ul className="space-y-1 text-xs text-slate-300">
                {cat.items.slice(0, 5).map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
