import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  MapPin,
  ArrowRight,
  Receipt,
  Sparkles,
} from "lucide-react";
import { Section } from "../components/ui/Section";
import Card from "../components/ui/Card";
import ServiceQuoteForm from "../components/ServiceQuoteForm";
import { SEO_LANDING_PAGES } from "../data/seoPagesData";

interface SeoLandingPageProps {
  slug: string;
}

export default function SeoLandingPage({ slug }: SeoLandingPageProps) {
  const page = SEO_LANDING_PAGES.find((p) => p.slug === slug) || SEO_LANDING_PAGES[0];
  const relatedPages = SEO_LANDING_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <Section surface="navy" divider={false}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main SEO Content */}
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10243D] border border-[#22D3EE]/35 text-xs font-mono-code font-bold uppercase tracking-widest text-[#22D3EE]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{page.targetKeyword}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {page.h1}
          </h1>

          <p className="text-base sm:text-lg text-[#AAB8CA] leading-relaxed">
            {page.subtitle}
          </p>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {page.highlights.map((hl) => (
              <Card key={hl} variant="default" padding="sm">
                <CheckCircle2 className="w-5 h-5 text-[#22D3EE] mb-2" />
                <p className="text-xs text-white font-medium leading-relaxed">{hl}</p>
              </Card>
            ))}
          </div>

          {page.ctaProductLink && (
            <Card variant="highlight" padding="md">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono-code uppercase text-[#22D3EE] mb-1 flex items-center gap-1.5">
                    <Receipt className="w-4 h-4" />
                    <span>Interactive Live Demo</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Try Our GST Billing Software Live in Your Browser
                  </h2>
                </div>
                <Link
                  to={page.ctaProductLink}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-bold shrink-0"
                >
                  <span>Launch Billing Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Card>
          )}

          {/* Deliverables */}
          <Card variant="elevated" padding="md">
            <h2 className="font-display text-xl font-bold text-white mb-4">
              What&apos;s Included in Our {page.pageName} Service
            </h2>
            <ul className="space-y-3">
              {page.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Service Areas */}
          <Card variant="default" padding="md">
            <h2 className="font-display text-lg font-bold text-white mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#22D3EE]" />
              <span>Service Coverage</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {page.areasServed.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-lg bg-[#071426] border border-[#2563EB]/30 text-xs text-[#AAB8CA]"
                >
                  {area}
                </span>
              ))}
            </div>
          </Card>

          {/* FAQs */}
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-white">
              Frequently Asked Questions — {page.targetKeyword}
            </h2>
            {page.faq.map((f) => (
              <Card key={f.q} variant="default" padding="sm">
                <h3 className="text-sm font-bold text-white mb-1">{f.q}</h3>
                <p className="text-xs text-[#AAB8CA] leading-relaxed">{f.a}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar Quote Form & Related SEO Pages */}
        <div className="lg:col-span-4 space-y-6">
          <ServiceQuoteForm
            serviceTitle={page.targetKeyword}
            division={page.division}
          />

          <Card variant="default" padding="md">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
              Explore More Solutions
            </h3>
            <ul className="space-y-2">
              {relatedPages.map((rp) => (
                <li key={rp.slug}>
                  <Link
                    to={`/${rp.slug}`}
                    className="text-xs text-[#AAB8CA] hover:text-[#22D3EE] flex items-center justify-between py-1"
                  >
                    <span>{rp.targetKeyword}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  );
}
