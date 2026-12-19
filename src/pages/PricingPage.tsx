import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { buildWhatsAppEnquiryUrl } from "../utils/enquiries";

interface PricingTier {
  id: string;
  category: "web" | "software" | "marketing" | "infra";
  badge: string;
  name: string;
  price: string;
  period: string;
  popular?: boolean;
  summary: string;
  features: string[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "web-starter",
    category: "web",
    badge: "Web Development",
    name: "Business Website",
    price: "₹14,999",
    period: "one-time",
    summary: "Fast, mobile-first corporate website with SEO setup and WhatsApp lead routing.",
    features: [
      "Up to 6 responsive custom pages",
      "Technical SEO, sitemap & Schema.org",
      "Contact form + WhatsApp instant chat",
      "SSL, Vercel/hosting deployment & 30-day support",
    ],
  },
  {
    id: "web-pro",
    category: "web",
    badge: "Web + 3D WebGL",
    name: "Growth Web & 3D Hub",
    price: "₹34,999",
    period: "one-time",
    popular: true,
    summary: "Full-stack React/TypeScript web platform with interactive 3D showcase & CMS/API.",
    features: [
      "Multi-page React architecture + 3D WebGL Hub",
      "Sub-0.8s Core Web Vitals optimization",
      "Enquiry management & bilingual chatbot",
      "Payment gateway (Razorpay/Stripe) ready",
    ],
  },
  {
    id: "pos-saas",
    category: "software",
    badge: "Software Products",
    name: "POS & GST Billing Suite",
    price: "₹7,999",
    period: "/ year",
    popular: true,
    summary: "Complete GST billing, 58mm/80mm thermal receipts, barcode inventory & CRM.",
    features: [
      "60+ pre-built industry templates",
      "A4 PDF export & thermal receipt printing",
      "WhatsApp digital invoice sharing",
      "Multi-GST slab (CGST/SGST/IGST) automation",
    ],
  },
  {
    id: "marketing-growth",
    category: "marketing",
    badge: "Digital Marketing",
    name: "SEO & Performance Ads",
    price: "₹12,000",
    period: "/ month",
    summary: "Local Chennai SEO, Google Search Console indexing, and ROI-focused Google/Meta Ads.",
    features: [
      "Google Business Profile & local Map Pack SEO",
      "Google Search & Meta lead generation setup",
      "GA4 conversion tracking & monthly reports",
      "Landing page conversion optimization",
    ],
  },
  {
    id: "infra-office",
    category: "infra",
    badge: "IT Infrastructure",
    name: "Office Network & CCTV Setup",
    price: "₹24,999",
    period: "starting",
    summary: "Enterprise router, managed PoE switch, 4K IP CCTV & clean Cat6A structured cabling.",
    features: [
      "On-site technical survey in Chennai",
      "Dual-WAN failover & 802.1Q VLAN setup",
      "4–8 HD/4K IP cameras + mobile NVR access",
      "Labeled patch panel & rack cable dressing",
    ],
  },
  {
    id: "infra-amc",
    category: "infra",
    badge: "24/7 IT AMC",
    name: "Annual Maintenance Contract",
    price: "₹9,500",
    period: "/ quarter",
    summary: "Proactive firewall patching, network monitoring & rapid emergency support.",
    features: [
      "99.99% uptime SLA monitoring",
      "Fortinet / Cisco / MikroTik firmware updates",
      "Quarterly on-site preventive hardware audit",
      "Priority remote & on-site emergency response",
    ],
  },
];

const CATEGORY_FILTERS = [
  { id: "all", label: "All Packages" },
  { id: "web", label: "Web Development" },
  { id: "software", label: "Software & POS" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "infra", label: "IT Infrastructure & AMC" },
];

export default function PricingPage() {
  const [filter, setFilter] = useState("all");

  const visibleTiers =
    filter === "all" ? PRICING_TIERS : PRICING_TIERS.filter((t) => t.category === filter);

  return (
    <Section surface="navy" divider={false}>
      <SectionHeader
        eyebrow="Packages & Quotations"
        title={
          <>
            Transparent <span className="text-[#22D3EE]">Pricing &amp; Plans</span>
          </>
        }
        subtitle="Choose a standard package or request a custom quotation tailored to your store count, office size, or software requirements."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {CATEGORY_FILTERS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filter === tab.id
                ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30 border border-[#22D3EE]/40"
                : "bg-[#10243D] text-[#AAB8CA] border border-[#2563EB]/25 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {visibleTiers.map((tier) => (
          <Card
            key={tier.id}
            variant={tier.popular ? "highlight" : "elevated"}
            padding="md"
            interactive
            className="flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono-code uppercase px-2.5 py-1 rounded-md bg-[#2563EB]/20 text-[#22D3EE] border border-[#2563EB]/40">
                  {tier.badge}
                </span>
                {tier.popular && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/40">
                    <Sparkles className="w-3 h-3" /> Popular
                  </span>
                )}
              </div>

              <h3 className="font-display text-xl font-bold text-white mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1.5 mb-3">
                <span className="font-display text-3xl font-extrabold text-white">
                  {tier.price}
                </span>
                <span className="text-xs text-[#AAB8CA]">{tier.period}</span>
              </div>
              <p className="text-sm text-[#AAB8CA] leading-relaxed mb-5">{tier.summary}</p>

              <ul className="space-y-2.5 mb-6">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#2563EB]/25 grid grid-cols-2 gap-2.5">
              <Link
                to={`/contact?service=${encodeURIComponent(`${tier.name} (${tier.price})`)}`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-bold transition-colors"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Button
                href={buildWhatsAppEnquiryUrl(`Pricing enquiry: ${tier.name} (${tier.price})`)}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Custom Quotation Banner */}
      <Card variant="highlight" padding="lg" className="text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Need a Custom Enterprise Quotation?
          </h3>
          <p className="text-sm sm:text-base text-[#AAB8CA]">
            For multi-branch networks, custom SaaS/ERP integrations, or full office cabling + CCTV
            deployments, we prepare an itemized BoQ after a free technical assessment.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/contact?service=Custom+Enterprise+Quotation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-sm"
            >
              <span>Request Custom BoQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Card>
    </Section>
  );
}
