import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { SIX_SERVICE_PAGES } from "./data/siteConfig";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesIndexPage = lazy(() => import("./pages/ServicesIndexPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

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
  "/services": {
    title: "Services | Web Development, SEO, Firewalls, CCTV & IT AMC — Nexus Creative",
    description:
      "Explore our 6 specialized engineering divisions: Web & 3D Apps, SEO & Marketing, Routers & Switches, Firewalls, CCTV Surveillance, and Structured Cabling & IT AMC.",
  },
  "/products": {
    title: "Products | GST Billing & Invoice Hub & 3D Tech Hub — Nexus Creative",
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
  "/contact": {
    title: "Contact Us & Free IT Survey | Nexus Creative Chennai",
    description:
      "Request a project quote or book an on-site network infrastructure survey in Chennai. Call or WhatsApp +91 70102 31792.",
  },
};

function RouteMetaUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    let meta = ROUTE_META[pathname];
    if (!meta && pathname.startsWith("/services/")) {
      const slug = pathname.replace("/services/", "");
      const svc = SIX_SERVICE_PAGES.find((s) => s.slug === slug);
      if (svc) {
        meta = {
          title: `${svc.title} | Nexus Creative Chennai`,
          description: svc.description,
        };
      }
    }
    if (meta) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", meta.description);
    }
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#04091a]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-2 border-blue-500/30 border-t-cyan-400 animate-spin" />
        <span className="text-xs font-mono-code uppercase tracking-widest text-cyan-300">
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
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
