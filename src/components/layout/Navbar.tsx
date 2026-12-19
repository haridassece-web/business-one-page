import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  ArrowRight,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import logoImg from "../../assets/nexus-logo.png";
import { SITE_INFO, SIX_SERVICE_PAGES } from "../../data/siteConfig";
import Button from "../ui/Button";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "text-[#22D3EE] bg-[#2563EB]/20"
        : "text-[#AAB8CA] hover:text-white hover:bg-[#10243D]"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#071426]/95 backdrop-blur-xl border-[#2563EB]/30 shadow-lg shadow-black/40"
          : "bg-[#071426]/85 backdrop-blur-md border-[#2563EB]/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={logoImg}
              alt="Nexus Creative Logo"
              className="w-10 h-10 rounded-xl object-contain bg-white p-1 border border-[#22D3EE]/50 shadow-md shadow-[#2563EB]/25 group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
                NEXUS <span className="text-[#22D3EE]">CREATIVE</span>
              </span>
              <span className="block text-[10px] font-mono-code tracking-widest uppercase text-[#AAB8CA]">
                Digital &amp; IT Infrastructure
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  location.pathname.startsWith("/services") ||
                  location.pathname === "/web-development" ||
                  location.pathname === "/digital-marketing" ||
                  location.pathname === "/it-infrastructure"
                    ? "text-[#22D3EE] bg-[#2563EB]/20"
                    : "text-[#AAB8CA] hover:text-white hover:bg-[#10243D]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-2 w-[540px]">
                  <div className="rounded-2xl bg-[#10243D]/98 backdrop-blur-2xl border border-[#2563EB]/40 shadow-2xl shadow-black/70 p-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      {SIX_SERVICE_PAGES.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={`/services/${svc.slug}`}
                          className="p-3 rounded-xl bg-[#071426]/80 hover:bg-[#2563EB]/20 border border-[#2563EB]/20 hover:border-[#22D3EE]/50 transition-all group"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            {svc.division === "Digital Solutions" ? (
                              <Cpu className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                            ) : (
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            )}
                            <span className="text-xs font-bold text-white group-hover:text-[#22D3EE] transition-colors">
                              {svc.shortTitle}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#AAB8CA] line-clamp-2 leading-snug">
                            {svc.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#2563EB]/25 flex items-center justify-between">
                      <span className="text-[11px] text-[#AAB8CA]">
                        Explore all 6 specialized engineering divisions
                      </span>
                      <Link
                        to="/services"
                        className="text-xs font-semibold text-[#22D3EE] hover:text-white inline-flex items-center gap-1"
                      >
                        View All Services <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/software-products" className={navLinkClass}>
              Software Products
            </NavLink>
            <NavLink to="/portfolio" className={navLinkClass}>
              Portfolio
            </NavLink>
            <NavLink to="/pricing" className={navLinkClass}>
              Pricing
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Button
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </Button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-[#2563EB]/30 border border-[#22D3EE]/30 transition-all"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl bg-[#10243D] border border-[#2563EB]/40 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#2563EB]/25 bg-[#071426]/98 backdrop-blur-2xl">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1.5">
            <NavLink to="/" end className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              About Us
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white hover:bg-[#10243D] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 border-l border-[#2563EB]/40 ml-4">
                  <Link
                    to="/services"
                    className="block px-3 py-2 rounded-lg text-xs font-bold text-[#22D3EE] hover:bg-[#10243D]"
                  >
                    All Services Overview
                  </Link>
                  {SIX_SERVICE_PAGES.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className="block px-3 py-2 rounded-lg text-xs text-[#AAB8CA] hover:text-white hover:bg-[#10243D]"
                    >
                      {svc.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/software-products" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              Software Products
            </NavLink>
            <NavLink to="/industries" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              Industries
            </NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              Portfolio
            </NavLink>
            <NavLink to="/pricing" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              Pricing
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-[#2563EB]/25 text-[#22D3EE]" : "text-white hover:bg-[#10243D]"}`}>
              Contact
            </NavLink>

            <div className="pt-3 grid grid-cols-2 gap-2.5">
              <Button
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="sm"
                className="w-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </Button>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-bold"
              >
                <span>Get Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
