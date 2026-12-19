import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin, Award, Users, ShieldCheck } from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { SITE_INFO } from "../data/siteConfig";
import founderImg from "../assets/founder-haridass-original.jpg";

export default function AboutPage() {
  return (
    <>
      <Section surface="navy">
        <SectionHeader
          eyebrow="About Nexus Creative"
          title={
            <>
              Engineering Digital Growth &amp;{" "}
              <span className="text-cyan-400">Resilient IT Infrastructure</span>
            </>
          }
          subtitle="Headquartered in Chennai, Nexus Creative bridges the gap between modern software engineering and mission-critical enterprise networking."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <Card variant="highlight" padding="sm" className="overflow-hidden">
              <img
                src={founderImg}
                alt="Haridass — Founder of Nexus Creative Chennai"
                className="w-full aspect-[4/4] object-cover rounded-xl"
              />
              <div className="pt-4 px-2 pb-1">
                <div className="font-display text-lg font-bold text-white">
                  {SITE_INFO.founder}
                </div>
                <div className="text-xs font-mono-code uppercase tracking-wider text-cyan-400">
                  Founder &amp; Principal Systems Architect
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {SITE_INFO.tagline}
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Most businesses are forced to coordinate between separate web developers, digital
              marketing agencies, billing software providers, and physical IT cabling contractors.
              Nexus Creative unifies all of them into a single accountable engineering partner.
            </p>
            <p className="text-slate-300 leading-relaxed">
              From our Chennai operations center, we design sub-second React &amp; 3D WebGL web
              platforms, deploy 60+ sector GST billing systems, and commission enterprise Cisco,
              MikroTik, Fortinet, and 4K CCTV infrastructure with 24/7 AMC support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <Card variant="default" padding="sm">
                <Award className="w-5 h-5 text-cyan-400 mb-2" />
                <div className="font-display text-xl font-bold text-white">180+</div>
                <div className="text-xs text-slate-400">Projects Shipped</div>
              </Card>
              <Card variant="default" padding="sm">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="font-display text-xl font-bold text-white">99.99%</div>
                <div className="text-xs text-slate-400">Network Uptime SLA</div>
              </Card>
              <Card variant="default" padding="sm">
                <Users className="w-5 h-5 text-blue-400 mb-2" />
                <div className="font-display text-xl font-bold text-white">24/7</div>
                <div className="text-xs text-slate-400">Chennai IT Support</div>
              </Card>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-slate-300 bg-[#071128] p-4 rounded-xl border border-blue-500/20">
              <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-white">Chennai Headquarters</div>
                <div className="text-slate-400 text-xs mt-0.5">{SITE_INFO.address}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Button href={SITE_INFO.whatsappUrl} target="_blank" rel="noreferrer" variant="secondary">
                <span>Message on WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section surface="deep" divider={false}>
        <SectionHeader
          eyebrow="Our Standards"
          title="Why Businesses Choose Nexus Creative"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Performance-First Code",
              desc: "Clean React, TypeScript, and semantic HTML built for Core Web Vitals, accessibility, and Google indexing.",
            },
            {
              title: "Enterprise-Grade Hardware",
              desc: "We deploy proven Cisco, Fortinet, MikroTik, Ubiquiti, and Hikvision hardware — never fragile consumer shortcuts.",
            },
            {
              title: "Transparent Local Support",
              desc: "Direct access to our Chennai engineering team via phone, WhatsApp, or on-site technical visits.",
            },
          ].map((item) => (
            <Card key={item.title} variant="elevated" padding="md">
              <CheckCircle2 className="w-6 h-6 text-cyan-400 mb-3" />
              <h3 className="font-display text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
