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
        ? "text-cyan-300 bg-blue-500/15"
        : "text-slate-300 hover:text-white hover:bg-white/5"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#030715]/95 backdrop-blur-xl border-blue-500/25 shadow-lg shadow-black/40"
          : "bg-[#04091a]/85 backdrop-blur-md border-blue-500/15"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={logoImg}
              alt="Nexus Creative Logo"
              className="w-10 h-10 rounded-xl object-cover border border-cyan-400/40 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform"
            />
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
                NEXUS <span className="text-cyan-400">CREATIVE</span>
              </span>
              <span className="block text-[10px] font-mono-code tracking-widest uppercase text-blue-300/80">
                Digital &amp; IT Infrastructure
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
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
                  location.pathname.startsWith("/services")
                    ? "text-cyan-300 bg-blue-500/15"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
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
                  <div className="rounded-2xl bg-[#071128]/98 backdrop-blur-2xl border border-blue-500/30 shadow-2xl shadow-black/70 p-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      {SIX_SERVICE_PAGES.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={`/services/${svc.slug}`}
                          className="p-3 rounded-xl bg-white/[0.03] hover:bg-blue-500/15 border border-white/5 hover:border-cyan-400/40 transition-all group"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            {svc.division === "Digital Solutions" ? (
                              <Cpu className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            ) : (
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            )}
                            <span className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                              {svc.shortTitle}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                            {svc.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-blue-500/20 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">
                        Explore all 6 specialized engineering divisions
                      </span>
                      <Link
                        to="/services"
                        className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
                      >
                        View All Services <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>
            <NavLink to="/industries" className={navLinkClass}>
              Industries
            </NavLink>
            <NavLink to="/portfolio" className={navLinkClass}>
              Portfolio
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-lg shadow-blue-600/25 transition-all"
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
            className="lg:hidden p-2 rounded-xl bg-blue-950/70 border border-blue-500/30 text-slate-200 hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-blue-500/20 bg-[#040a1d]/98 backdrop-blur-2xl">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1.5">
            <NavLink to="/" end className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-blue-500/20 text-cyan-300" : "text-slate-200 hover:bg-white/5"}`}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-blue-500/20 text-cyan-300" : "text-slate-200 hover:bg-white/5"}`}>
              About Us
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/5 cursor-pointer"
              >
                <span>Services (6 Divisions)</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 border-l border-blue-500/30 ml-4">
                  <Link
                    to="/services"
                    className="block px-3 py-2 rounded-lg text-xs font-bold text-cyan-300 hover:bg-white/5"
                  >
                    All Services Overview
                  </Link>
                  {SIX_SERVICE_PAGES.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className="block px-3 py-2 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-white/5"
                    >
                      {svc.shortTitle}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/products" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-blue-500/20 text-cyan-300" : "text-slate-200 hover:bg-white/5"}`}>
              Products &amp; Billing Hub
            </NavLink>
            <NavLink to="/industries" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-blue-500/20 text-cyan-300" : "text-slate-200 hover:bg-white/5"}`}>
              Industries
            </NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-blue-500/20 text-cyan-300" : "text-slate-200 hover:bg-white/5"}`}>
              Portfolio
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `block px-3.5 py-2.5 rounded-xl text-sm font-semibold ${isActive ? "bg-blue-500/20 text-cyan-300" : "text-slate-200 hover:bg-white/5"}`}>
              Contact Us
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
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold"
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
