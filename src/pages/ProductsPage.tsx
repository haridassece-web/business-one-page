import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Receipt, Box } from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import BillingInvoiceHub from "../components/BillingInvoiceHub";
import Nexus3DTechHubSection from "../components/Nexus3DTechHubSection";
import QuantumCore3D from "../components/QuantumCore3D";

export default function ProductsPage() {
  const navigate = useNavigate();
  const [activeProduct, setActiveProduct] = useState<"billing" | "hub3d">("billing");

  return (
    <>
      <Section surface="navy">
        <SectionHeader
          eyebrow="Products & Software Platforms"
          title={
            <>
              Interactive <span className="text-cyan-400">Software &amp; 3D Suites</span>
            </>
          }
          subtitle="Test our flagship GST Billing & Invoicing platform for 60+ business categories or explore our interactive 3D WebGL technology hub."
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
            <span>GST Billing &amp; Invoice Hub</span>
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
          <div className="rounded-2xl overflow-hidden border border-blue-500/30 shadow-2xl">
            <BillingInvoiceHub />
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
