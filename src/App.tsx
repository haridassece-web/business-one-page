import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { SIX_SERVICE_PAGES } from "./data/siteConfig";
import { SEO_LANDING_PAGES } from "./data/seoPagesData";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesIndexPage = lazy(() => import("./pages/ServicesIndexPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const SeoLandingPage = lazy(() => import("./pages/SeoLandingPage"));

const ROUTE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Nexus Creative | Web Development & IT Network Infrastructure Chennai",
    description:
      "Nexus Creative in Chennai delivers high-performance Web Development, 3D WebGL, SEO, GST Billing Software & Enterprise IT Network Infrastructure (Cisco, Fortinet, CCTV). Call +91 70102 31792.",
  },
  "/about": {
    title: "About Us | Nexus Creative Chennai",
    description:
      "Meet Nexus Creative in Chennai — unifying Full-Stack Web & 3D Software Engineering with Enterprise Network & IT Infrastructure.",
  },
  "/web-development": {
    title: "Web Development & 3D WebGL | Nexus Creative Chennai",
    description:
      "Sub-second React, TypeScript, and interactive 3D WebGL websites and web applications engineered in Chennai.",
  },
  "/software-products": {
    title: "Software Products | SaaS Billing, POS & CRM — Nexus Creative",
    description:
      "Try the Nexus POS & GST Billing Hub for 60+ business categories and explore our interactive 3D WebGL Technology Hub.",
  },
  "/digital-marketing": {
    title: "Digital Marketing & SEO | Nexus Creative Chennai",
    description:
      "Technical SEO, Google Business Profile optimization, and ROI-focused Google & Meta Ads in Chennai.",
  },
  "/it-infrastructure": {
    title: "IT Infrastructure | Networking, Firewalls & CCTV — Nexus Creative",
    description:
      "Enterprise Cisco/MikroTik routing, Fortinet firewalls, 4K CCTV, Cat6A cabling, and 24/7 IT AMC in Chennai.",
  },
  "/services": {
    title: "Services | Web Development, SEO, Firewalls, CCTV & IT AMC — Nexus Creative",
    description:
      "Explore our 6 specialized engineering divisions: Web & 3D Apps, SEO & Marketing, Routers & Switches, Firewalls, CCTV Surveillance, and Structured Cabling & IT AMC.",
  },
  "/products": {
    title: "Software Products | POS & GST Billing Hub — Nexus Creative",
    description:
      "Try the Nexus GST Billing & Invoice Hub for 60+ business categories and explore our interactive 3D WebGL Technology Hub.",
  },
  "/industries": {
    title: "Industries Served | 60+ Business & IT Sectors — Nexus Creative",
    description:
      "Tailored web, GST billing, and IT network infrastructure solutions for retail, healthcare, corporate offices, logistics, hospitality, and institutions.",
  },
  "/portfolio": {
    title: "Portfolio & Case Studies | Nexus Creative Chennai",
    description:
      "View live client websites, SaaS dashboards, logistics portals, and web platforms engineered by Nexus Creative.",
  },
  "/pricing": {
    title: "Pricing & Packages | Web, POS & IT Infrastructure — Nexus Creative",
    description:
      "Transparent packages and custom quotations for websites, POS & GST billing software, digital marketing, and office IT infrastructure.",
  },
  "/contact": {
    title: "Contact Us & Free IT Survey | Nexus Creative Chennai",
    description:
      "Request a project quote or book an on-site network infrastructure survey in Chennai. Call or WhatsApp +91 70102 31792.",
  },
};

function RouteMetaUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    let meta = ROUTE_META[normalized];
    if (!meta && normalized.startsWith("/services/")) {
      const slug = normalized.replace("/services/", "");
      const svc = SIX_SERVICE_PAGES.find((s) => s.slug === slug);
      if (svc) {
        meta = {
          title: `${svc.title} | Nexus Creative Chennai`,
          description: svc.description,
        };
      }
    }
    if (!meta) {
      const seoPage = SEO_LANDING_PAGES.find((p) => `/${p.slug}` === normalized);
      if (seoPage) {
        meta = {
          title: seoPage.metaTitle,
          description: seoPage.metaDescription,
        };
      }
    }
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", meta.description);
    }
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      const canonicalPath = normalized === "/" ? "/" : `${normalized}/`;
      canonicalEl.setAttribute("href", `https://www.nexuscreative.site${canonicalPath}`);
    }
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#071426]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-[#2563EB]/30 border-t-[#22D3EE] animate-spin" />
        <span className="text-xs font-mono-code uppercase tracking-widest text-[#22D3EE]">
          Loading...
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const basename =
    typeof window !== "undefined" && window.location.pathname.startsWith("/business-one-page")
      ? "/business-one-page"
      : "/";

  return (
    <BrowserRouter basename={basename}>
      <RouteMetaUpdater />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="/web-development"
              element={<ServiceDetailPage defaultSlug="web-development" />}
            />
            <Route path="/software-products" element={<ProductsPage />} />
            <Route
              path="/digital-marketing"
              element={<ServiceDetailPage defaultSlug="digital-marketing" />}
            />
            <Route
              path="/it-infrastructure"
              element={<ServiceDetailPage defaultSlug="network-routing-switching" />}
            />
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {SEO_LANDING_PAGES.map((seo) => (
              <Route
                key={seo.slug}
                path={`/${seo.slug}`}
                element={<SeoLandingPage slug={seo.slug} />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
