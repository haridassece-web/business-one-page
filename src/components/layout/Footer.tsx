import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle, Globe, Shield } from "lucide-react";
import logoImg from "../../assets/nexus-logo.png";
import { SITE_INFO } from "../../data/siteConfig";
import { SEO_LANDING_PAGES } from "../../data/seoPagesData";
import { get3DHubStandaloneUrl } from "../../utils/hub3d";

interface FooterProps {
  onOpenLeadsAdmin?: () => void;
}

export default function Footer({ onOpenLeadsAdmin }: FooterProps) {
  return (
    <footer className="bg-[#050f1d] border-t border-[#2563EB]/25 text-[#AAB8CA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Nexus Creative Logo"
                className="w-10 h-10 rounded-xl object-contain bg-white p-1 border border-[#22D3EE]/50"
              />
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  NEXUS <span className="text-[#22D3EE]">CREATIVE</span>
                </div>
                <div className="text-[10px] font-mono-code uppercase tracking-widest text-[#AAB8CA]">
                  {SITE_INFO.tagline}
                </div>
              </div>
            </Link>
            <p className="text-sm text-[#AAB8CA] leading-relaxed">
              Two unified technology divisions in Chennai: Full-Stack Web &amp; 3D Software
              Engineering, and Enterprise Network &amp; IT Infrastructure.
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10243D] hover:bg-[#173254] border border-[#2563EB]/40 text-[#22D3EE] text-xs font-semibold transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Live Portal</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#22D3EE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#22D3EE] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/software-products" className="hover:text-[#22D3EE] transition-colors">
                  Software Products
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#22D3EE] transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-[#22D3EE] transition-colors">
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#22D3EE] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Solutions &amp; Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/web-development" className="hover:text-[#22D3EE] transition-colors">
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/digital-marketing" className="hover:text-[#22D3EE] transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/it-infrastructure" className="hover:text-[#22D3EE] transition-colors">
                  IT Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/services/cybersecurity-firewalls" className="hover:text-[#22D3EE] transition-colors">
                  Firewalls &amp; Security
                </Link>
              </li>
              <li>
                <Link to="/services/cctv-surveillance" className="hover:text-[#22D3EE] transition-colors">
                  CCTV Surveillance
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#22D3EE] transition-colors">
                  Industries (60+ Sectors)
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters & Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Chennai Headquarters
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <a
                  href={`tel:+${SITE_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors font-medium"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#22D3EE] shrink-0" />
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

        {/* Dedicated SEO Solution Pages */}
        <div className="mt-10 pt-6 border-t border-[#2563EB]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="font-semibold text-white">Chennai &amp; India Solutions:</span>
          {SEO_LANDING_PAGES.map((seo) => (
            <Link
              key={seo.slug}
              to={`/${seo.slug}`}
              className="text-[#AAB8CA] hover:text-[#22D3EE] transition-colors"
            >
              {seo.targetKeyword}
            </Link>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-[#2563EB]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AAB8CA]">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={get3DHubStandaloneUrl("cyber")}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#22D3EE] transition-colors"
            >
              Standalone 3D Hub ↗
            </a>
            {onOpenLeadsAdmin && (
              <button
                type="button"
                onClick={onOpenLeadsAdmin}
                className="inline-flex items-center gap-1 hover:text-[#22D3EE] transition-colors cursor-pointer"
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
