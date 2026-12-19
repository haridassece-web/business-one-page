import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Receipt,
  Box,
  Printer,
  Barcode,
  FileSpreadsheet,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Layers,
} from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import BillingInvoiceHub from "../components/BillingInvoiceHub";
import Nexus3DTechHubSection from "../components/Nexus3DTechHubSection";
import QuantumCore3D from "../components/QuantumCore3D";
import { buildWhatsAppEnquiryUrl } from "../utils/enquiries";

const POS_FEATURES = [
  {
    icon: Layers,
    title: "60+ Industry POS Templates",
    desc: "Pre-configured item catalogs, tax slabs, and custom fields for retail, pharmacy, dining, electronics, and services.",
  },
  {
    icon: Printer,
    title: "58mm / 80mm Thermal & A4 PDF",
    desc: "Print crisp thermal POS receipts at the counter or export branded GST-compliant A4 PDF invoices in one click.",
  },
  {
    icon: Barcode,
    title: "Barcode & Stock Control",
    desc: "Real-time inventory tracking, HSN/SAC codes, CGST/SGST/IGST auto-splits, and fast item search.",
  },
  {
    icon: FileSpreadsheet,
    title: "WhatsApp Bill Sharing",
    desc: "Send itemized digital invoices and payment summaries directly to customer WhatsApp numbers.",
  },
];

const FEATURED_SECTORS = [
  "Supermarket & Grocery",
  "Pharmacy & Medical",
  "Restaurant & Cafe",
  "Electronics & Mobile",
  "Textile & Apparel",
  "Hardware & Electrical",
];

export default function ProductsPage() {
  const navigate = useNavigate();
  const [activeProduct, setActiveProduct] = useState<"billing" | "hub3d">("billing");

  return (
    <>
      <Section surface="navy" divider={false}>
        <SectionHeader
          eyebrow="Products & Software Platforms"
          title={
            <>
              Nexus <span className="text-cyan-400">POS &amp; Billing Suite</span>
            </>
          }
          subtitle="Experience our browser-based GST POS & invoicing platform built for 60+ business categories, or explore our interactive 3D WebGL technology hub."
        />

        {/* Product Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            type="button"
            onClick={() => setActiveProduct("billing")}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeProduct === "billing"
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/30"
                : "bg-[#071128] border border-blue-500/25 text-slate-300 hover:text-white"
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>POS &amp; GST Billing Hub</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveProduct("hub3d")}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeProduct === "hub3d"
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-600/30"
                : "bg-[#071128] border border-blue-500/25 text-slate-300 hover:text-white"
            }`}
          >
            <Box className="w-4 h-4" />
            <span>Interactive 3D Tech Hub</span>
          </button>
        </div>

        {activeProduct === "billing" ? (
          <div className="space-y-10">
            {/* POS Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {POS_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <Card key={feat.title} variant="elevated" padding="sm" interactive>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-cyan-400 mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white mb-1.5">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{feat.desc}</p>
                  </Card>
                );
              })}
            </div>

            {/* POS Deployment Banner */}
            <Card variant="highlight" padding="md">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono-code uppercase tracking-wider text-cyan-300 font-bold">
                      Live Interactive POS Demo Below
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> No Login Required
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FEATURED_SECTORS.map((sec) => (
                      <span
                        key={sec}
                        className="px-2.5 py-1 rounded-lg bg-[#04091a]/80 border border-blue-500/25 text-[11px] text-slate-200"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <Link
                    to="/contact?service=Custom+POS+%26+GST+Billing+Deployment"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold"
                  >
                    <span>Deploy for Your Store</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Button
                    href={buildWhatsAppEnquiryUrl("POS & GST Billing Software")}
                    target="_blank"
                    rel="noreferrer"
                    variant="whatsapp"
                    size="sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book POS Demo</span>
                  </Button>
                </div>
              </div>
            </Card>

            {/* Live Interactive Billing Hub */}
            <div className="rounded-2xl overflow-hidden border border-blue-500/30 shadow-2xl">
              <BillingInvoiceHub />
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            <Nexus3DTechHubSection
              onSelectService={(svc) =>
                navigate(`/contact?service=${encodeURIComponent(svc)}`)
              }
              onRequestSurvey={() => navigate("/contact?service=On-Site+3D+%26+IT+Survey")}
            />
            <QuantumCore3D onHireClick={() => navigate("/contact")} />
          </div>
        )}
      </Section>
    </>
  );
}
