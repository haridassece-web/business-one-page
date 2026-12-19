import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle, Globe, Shield } from "lucide-react";
import logoImg from "../../assets/nexus-logo.png";
import { SITE_INFO, SIX_SERVICE_PAGES } from "../../data/siteConfig";

interface FooterProps {
  onOpenLeadsAdmin?: () => void;
}

export default function Footer({ onOpenLeadsAdmin }: FooterProps) {
  return (
    <footer className="bg-[#020612] border-t border-blue-500/20 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Nexus Creative Logo"
                className="w-10 h-10 rounded-xl object-cover border border-cyan-400/40"
              />
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  NEXUS <span className="text-cyan-400">CREATIVE</span>
                </div>
                <div className="text-[10px] font-mono-code uppercase tracking-widest text-blue-300/80">
                  {SITE_INFO.tagline}
                </div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Two unified technology divisions in Chennai: Full-Stack Web &amp; 3D Software Engineering, and Enterprise Network &amp; IT Infrastructure.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Support</span>
              </a>
              <a
                href={SITE_INFO.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/30 text-cyan-300 text-xs font-semibold transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Live Portal</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company &amp; Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-cyan-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-cyan-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-slate-400 hover:text-cyan-300 transition-colors">
                  Products &amp; Billing Hub
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-400 hover:text-cyan-300 transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-slate-400 hover:text-cyan-300 transition-colors">
                  Client Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-cyan-300 transition-colors">
                  Contact &amp; Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Six Service Pages */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Specialized Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SIX_SERVICE_PAGES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Headquarters & Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Chennai Headquarters
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href={`tel:+${SITE_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors font-medium"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-blue-500/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="./3d-hub/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              Standalone 3D Hub ↗
            </a>
            {onOpenLeadsAdmin && (
              <button
                type="button"
                onClick={onOpenLeadsAdmin}
                className="inline-flex items-center gap-1 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Enquiry Manager</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
