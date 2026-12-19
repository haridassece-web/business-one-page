import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  Clock,
  Shield,
} from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import EnquiryManagerModal from "../components/EnquiryManagerModal";
import { SITE_INFO, SIX_SERVICE_PAGES } from "../data/siteConfig";
import { submitEnquiry, buildWhatsAppEnquiryUrl } from "../utils/enquiries";

const TIMELINE_OPTIONS = [
  "Urgent (This Week)",
  "Standard (2–4 Weeks)",
  "Enterprise / Annual AMC",
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Digital Solutions & Web",
    service: preselectedService || SIX_SERVICE_PAGES[0].title,
    timeline: TIMELINE_OPTIONS[1],
    message: "",
  });
  const [humanChecked, setHumanChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [leadsOpen, setLeadsOpen] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg("Please fill in your name, email address, and mobile number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!humanChecked) {
      setErrorMsg("Please confirm this is a genuine business enquiry.");
      return;
    }

    setSubmitting(true);
    await submitEnquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      category: formData.category,
      service: formData.service,
      message: `[Timeline: ${formData.timeline}] ${formData.message.trim()}`,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <Section surface="navy" divider={false}>
      <SectionHeader
        eyebrow="Get in Touch"
        title={
          <>
            Request a Quote or{" "}
            <span className="text-cyan-400">On-Site IT Survey</span>
          </>
        }
        subtitle="Connect directly with our Chennai engineering team via enquiry form, WhatsApp, or phone."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Info + Map */}
        <div className="lg:col-span-5 space-y-5">
          <Card variant="elevated" padding="md" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-white">
                Chennai Headquarters
              </h2>
              <button
                type="button"
                onClick={() => setLeadsOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/30 text-[11px] font-semibold text-cyan-300 cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Manage Leads</span>
              </button>
            </div>
            <div className="space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <a href={`tel:+${SITE_INFO.phoneRaw}`} className="hover:text-white font-semibold">
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white break-all">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>{SITE_INFO.hours}</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                href={buildWhatsAppEnquiryUrl(formData.service)}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="md"
                className="w-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Chat</span>
              </Button>
            </div>
          </Card>

          <Card variant="default" padding="none" className="overflow-hidden">
            <iframe
              title="Nexus Creative Chennai Location Map"
              src="https://www.google.com/maps?q=13.0645,80.1345&z=15&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Card>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-7">
          <Card variant="highlight" padding="lg">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Enquiry Received!
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Your enquiry for{" "}
                  <strong>{formData.service}</strong> ({formData.timeline}) has been logged and
                  dispatched to {SITE_INFO.email}.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Button
                    href={buildWhatsAppEnquiryUrl(`${formData.service} (${formData.name})`)}
                    target="_blank"
                    rel="noreferrer"
                    variant="whatsapp"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Also Send on WhatsApp</span>
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData((p) => ({ ...p, message: "" }));
                    }}
                  >
                    Submit Another Enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h2 className="font-display text-2xl font-bold text-white mb-1">
                  Send Your Project or IT Requirement
                </h2>
                <p className="text-xs text-slate-400 mb-4">
                  Fields marked with * are required. We respond within 2 business hours.
                </p>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#04091a] border border-blue-500/30 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#04091a] border border-blue-500/30 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#04091a] border border-blue-500/30 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Division
                    </label>
                    <select
                      id="contact-category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#04091a] border border-blue-500/30 text-sm text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="Digital Solutions & Web">Digital Solutions &amp; Web</option>
                      <option value="Network & IT Infrastructure">Network &amp; IT Infrastructure</option>
                      <option value="GST Billing & SaaS">GST Billing &amp; SaaS</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Service / Solution Needed
                  </label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#04091a] border border-blue-500/30 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    {SIX_SERVICE_PAGES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Custom POS & GST Billing Deployment">Custom POS &amp; GST Billing Deployment</option>
                    <option value="On-Site Network Survey">On-Site Network Survey</option>
                    <option value="IT AMC Support">24/7 IT AMC Support</option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Expected Timeline
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIMELINE_OPTIONS.map((tl) => (
                      <button
                        key={tl}
                        type="button"
                        onClick={() => setFormData({ ...formData, timeline: tl })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          formData.timeline === tl
                            ? "bg-blue-600 text-white border border-cyan-400/50"
                            : "bg-[#04091a] text-slate-300 border border-blue-500/25 hover:border-blue-400/50"
                        }`}
                      >
                        {tl}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Project Brief / Requirements
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your website goals, POS store count, office size, camera count, or timeline..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#04091a] border border-blue-500/30 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={humanChecked}
                    onChange={(e) => setHumanChecked(e.target.checked)}
                    className="w-4 h-4 rounded accent-cyan-400"
                  />
                  <span>I confirm this is a genuine business enquiry.</span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-lg shadow-blue-600/30 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? "Dispatching Enquiry..." : "Submit Enquiry"}</span>
                </button>
              </form>
            )}
          </Card>
        </div>
      </div>

      <EnquiryManagerModal open={leadsOpen} onClose={() => setLeadsOpen(false)} />
    </Section>
  );
}
