import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  Receipt,
  Sparkles,
  PhoneCall,
  Code2,
  TrendingUp,
  Network,
  ShieldAlert,
  Cctv,
  Cable,
  Calendar,
} from "lucide-react";
import Hero3DHub from "../components/Hero3DHub";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import {
  SITE_INFO,
  SIX_SERVICE_PAGES,
  TESTIMONIALS_DATA,
} from "../data/siteConfig";
import { PORTFOLIO_PROJECTS } from "../data/portfolioData";
import { SECTOR_TEMPLATES } from "../data/billingSectorsData";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-development": Code2,
  "digital-marketing": TrendingUp,
  "network-routing-switching": Network,
  "cybersecurity-firewalls": ShieldAlert,
  "cctv-surveillance": Cctv,
  "structured-cabling-amc": Cable,
};

export default function HomePage() {
  const navigate = useNavigate();
  const sectorCount = Object.keys(SECTOR_TEMPLATES).length;

  return (
    <>
      {/* 1. PREMIUM HERO SECTION WITH SUBTLE ANIMATION */}
      <section className="relative overflow-hidden bg-[#071426] border-b border-[#2563EB]/25 pt-10 pb-16 lg:pt-16 lg:pb-24">
        {/* Subtle Animated Ambient Navy/Blue/Cyan Glows */}
        <div
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] bg-[#2563EB]/15 rounded-full blur-[140px] pointer-events-none"
          style={{ animation: "pulse-glow 8s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[440px] h-[440px] bg-[#22D3EE]/10 rounded-full blur-[130px] pointer-events-none"
          style={{ animation: "float 9s ease-in-out infinite" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10243D] border border-[#22D3EE]/35 text-xs font-mono-code font-bold uppercase tracking-widest text-[#22D3EE]">
                <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
                <span>Chennai&apos;s Unified Web &amp; IT Partner</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.08]">
                Digital Engineering &amp;{" "}
                <span className="bg-gradient-to-r from-[#22D3EE] via-blue-400 to-[#2563EB] bg-clip-text text-transparent">
                  Enterprise Network
                </span>{" "}
                Infrastructure
              </h1>

              <p className="text-[#AAB8CA] text-base sm:text-lg leading-relaxed max-w-xl">
                {SITE_INFO.tagline} From sub-second React &amp; 3D WebGL applications to
                Cisco/Fortinet firewalls, CCTV surveillance, and GST billing software — engineered
                under one roof.
              </p>

              {/* Clear Consultation Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-[#2563EB]/30 border border-[#22D3EE]/35 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Free Consultation</span>
                </Link>
                <Button
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="whatsapp"
                  size="lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </Button>
              </div>

              {/* Verified Animated Statistics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2563EB]/25 max-w-lg">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    <AnimatedCounter target={PORTFOLIO_PROJECTS.length} />
                  </div>
                  <div className="text-xs text-[#AAB8CA]">Live Client Portals</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#22D3EE]">
                    <AnimatedCounter target={sectorCount} suffix="+" />
                  </div>
                  <div className="text-xs text-[#AAB8CA]">POS Billing Sectors</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    <AnimatedCounter target={SIX_SERVICE_PAGES.length} />
                  </div>
                  <div className="text-xs text-[#AAB8CA]">Core IT Divisions</div>
                </div>
              </div>
            </div>

            {/* Interactive 3D Hub Showcase */}
            <div className="lg:col-span-6">
              <Hero3DHub
                onHireClick={() => navigate("/contact")}
                onRequestQuote={() => navigate("/contact")}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION & TWO DIVISIONS (#10243D Section Surface) */}
      <Section surface="slate" id="company-intro">
        <SectionHeader
          eyebrow="About Nexus Creative"
          title={
            <>
              One Partner. <span className="text-[#22D3EE]">Two Core Technology Divisions.</span>
            </>
          }
          subtitle="Instead of juggling separate web agencies, software vendors, and IT cabling contractors, businesses trust Nexus Creative for complete digital and physical infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="highlight" padding="lg" interactive>
            <div className="w-12 h-12 rounded-xl bg-[#2563EB]/20 border border-[#22D3EE]/35 flex items-center justify-center text-[#22D3EE] mb-5">
              <Cpu className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono-code uppercase tracking-widest text-[#22D3EE] mb-2">
              Division 01
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              Digital Solutions &amp; Software
            </h3>
            <p className="text-[#AAB8CA] text-sm leading-relaxed mb-5">
              High-converting websites, React 19 SaaS portals, interactive 3D WebGL hubs, GST
              billing platforms, and ROI-driven SEO &amp; Google/Meta marketing.
            </p>
            <ul className="space-y-2 text-sm text-white/90 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span>Sub-0.8s Core Web Vitals &amp; mobile-first UI</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span>{sectorCount}+ Industry GST Billing &amp; POS Suite</span>
              </li>
            </ul>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] hover:text-white"
            >
              Learn about our studio <ArrowRight className="w-4 h-4" />
            </Link>
          </Card>

          <Card variant="highlight" padding="lg" interactive>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-400 mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono-code uppercase tracking-widest text-emerald-400 mb-2">
              Division 02
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-3">
              Enterprise Network &amp; IT Infrastructure
            </h3>
            <p className="text-[#AAB8CA] text-sm leading-relaxed mb-5">
              End-to-end office networking across Chennai: Cisco/MikroTik routers, Fortinet
              firewalls, 4K CCTV security, Cat6A/Fiber cabling, and 24/7 IT AMC.
            </p>
            <ul className="space-y-2 text-sm text-white/90 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Dual-WAN failover, VLANs &amp; encrypted VPNs</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>On-site technical surveys &amp; clean 42U rack builds</span>
              </li>
            </ul>
            <Link
              to="/it-infrastructure"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-white"
            >
              Explore IT infrastructure <ArrowRight className="w-4 h-4" />
            </Link>
          </Card>
        </div>
      </Section>

      {/* 3. SERVICES & PRODUCT HIGHLIGHTS WITH PROFESSIONAL ICONS */}
      <Section surface="navy" id="services-overview">
        <SectionHeader
          eyebrow="6 Specialized Service Pillars"
          title={
            <>
              Full-Spectrum <span className="text-[#22D3EE]">Engineering Services</span>
            </>
          }
          subtitle="Select any service division to inspect deliverables, supported hardware/tech stacks, and request a service-specific quote."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SIX_SERVICE_PAGES.map((svc) => {
            const Icon = SERVICE_ICONS[svc.slug] || Cpu;
            return (
              <Card
                key={svc.slug}
                variant="default"
                padding="md"
                interactive
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#2563EB]/20 border border-[#22D3EE]/35 flex items-center justify-center text-[#22D3EE]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono-code uppercase px-2.5 py-1 rounded-md bg-[#071426] text-[#22D3EE] border border-[#2563EB]/35">
                      {svc.heroMetric}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">{svc.title}</h3>
                  <p className="text-sm text-[#AAB8CA] leading-relaxed mb-4">{svc.tagline}</p>
                </div>
                <Link
                  to={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] hover:text-white pt-3 border-t border-[#2563EB]/20"
                >
                  Explore Service &amp; Quote <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            );
          })}
        </div>

        {/* Product Highlight Banner: POS & Billing Hub */}
        <Card variant="highlight" padding="lg" className="mt-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-[#22D3EE]">
                <Receipt className="w-4 h-4" />
                <span>Flagship SaaS Product</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Nexus POS &amp; GST Billing Suite ({sectorCount}+ Industries)
              </h3>
              <p className="text-[#AAB8CA] text-sm sm:text-base leading-relaxed">
                Generate GST invoices, 58mm/80mm thermal receipts, A4 PDF exports, barcode labels,
                and instant WhatsApp bill shares right in your browser.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/software-products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-sm transition-colors shadow-lg shadow-[#2563EB]/30"
              >
                <span>Launch POS &amp; Billing Hub</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact?service=Custom+POS+%26+GST+Billing+Deployment"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#071426] hover:bg-[#173254] border border-[#22D3EE]/40 text-[#22D3EE] font-semibold text-sm transition-colors"
              >
                <span>Request POS Demo</span>
              </Link>
            </div>
          </div>
        </Card>
      </Section>

      {/* 4. REAL PROJECT SCREENSHOTS & TESTIMONIALS (#10243D Section Surface) */}
      <Section surface="slate" id="portfolio-preview">
        <SectionHeader
          eyebrow="Client Case Studies"
          title={
            <>
              Production Websites &amp; <span className="text-[#22D3EE]">Real Deployments</span>
            </>
          }
          subtitle="Real web applications, logistics dashboards, and heritage portals shipped for businesses across India."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {PORTFOLIO_PROJECTS.slice(0, 3).map((item) => (
            <Card key={item.id} variant="elevated" padding="none" interactive className="overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-[#071426] overflow-hidden border-b border-[#2563EB]/25">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#22D3EE] mb-1">
                    {item.category}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-1.5">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#AAB8CA] leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#2563EB]/20 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-300 font-semibold">
                    {item.metrics}
                  </span>
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:text-white"
                  >
                    Live <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mb-14">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#071426] hover:bg-[#173254] border border-[#22D3EE]/40 text-[#22D3EE] font-semibold text-sm transition-colors"
          >
            <span>View Full Portfolio ({PORTFOLIO_PROJECTS.length} Projects)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS_DATA.map((t) => (
            <Card key={t.author} variant="default" padding="md">
              <div className="text-[11px] font-mono-code uppercase text-[#22D3EE] mb-3">
                {t.tag}
              </div>
              <p className="text-sm text-white/90 leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="text-sm font-bold text-white">{t.author}</div>
              <div className="text-xs text-[#AAB8CA]">{t.role}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 5. CONTACT & CONSULTATION CALL-TO-ACTION */}
      <Section surface="navy" divider={false}>
        <Card variant="highlight" padding="lg" className="text-center">
          <div className="max-w-2xl mx-auto space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Ready to Upgrade Your Digital Presence or Office Network?
            </h2>
            <p className="text-[#AAB8CA] text-base leading-relaxed">
              Book a free technical consultation or request an on-site IT infrastructure survey in
              Chennai.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-[#2563EB]/30"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Free Consultation</span>
              </Link>
              <Button
                href={`tel:+${SITE_INFO.phoneRaw}`}
                variant="secondary"
                size="lg"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call {SITE_INFO.phoneDisplay}</span>
              </Button>
            </div>
          </div>
        </Card>
      </Section>
    </>
  );
}
