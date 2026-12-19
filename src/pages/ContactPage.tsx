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
  Calendar,
  FileText,
} from "lucide-react";
import { Section, SectionHeader } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import EnquiryManagerModal from "../components/EnquiryManagerModal";
import { SITE_INFO, SIX_SERVICE_PAGES } from "../data/siteConfig";
import {
  submitEnquiry,
  validateLeadInput,
  buildWhatsAppEnquiryUrl,
  buildMailtoEnquiryUrl,
} from "../utils/enquiries";

const TIMELINE_OPTIONS = [
  "Urgent (This Week)",
  "Standard (2–4 Weeks)",
  "Enterprise / Annual AMC",
];

const CONSULTATION_SLOTS = [
  "10:00 AM – 1:00 PM",
  "2:00 PM – 5:00 PM",
  "5:30 PM – 8:00 PM",
];

const CONSULTATION_MODES = [
  "Phone Call",
  "WhatsApp Video",
  "On-Site Visit (Chennai)",
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [mode, setMode] = useState<"quote" | "booking">("quote");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Digital Solutions & Web",
    service: preselectedService || SIX_SERVICE_PAGES[0].title,
    timeline: TIMELINE_OPTIONS[1],
    bookingDate: "",
    bookingSlot: CONSULTATION_SLOTS[0],
    bookingMode: CONSULTATION_MODES[0],
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [humanChecked, setHumanChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    dispatched: boolean;
    needsActivation: boolean;
    deliveryNote: string;
  } | null>(null);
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

    const validationError = validateLeadInput({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      honeypot,
    });
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    if (mode === "booking" && !formData.bookingDate) {
      setErrorMsg("Please select a preferred date for your consultation.");
      return;
    }
    if (captchaAnswer.trim() !== "7") {
      setErrorMsg("Spam check failed: Please answer 4 + 3 = 7.");
      return;
    }
    if (!humanChecked) {
      setErrorMsg("Please confirm this is a genuine business enquiry.");
      return;
    }

    const composedMessage =
      mode === "booking"
        ? `[CONSULTATION BOOKING] Date: ${formData.bookingDate} | Slot: ${formData.bookingSlot} | Mode: ${formData.bookingMode} | Notes: ${formData.message.trim()}`
        : `[Timeline: ${formData.timeline}] ${formData.message.trim()}`;

    setSubmitting(true);
    const res = await submitEnquiry({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      category: mode === "booking" ? "Consultation Booking" : formData.category,
      service: formData.service,
      message: composedMessage,
      honeypot,
    });
    setSubmitting(false);
    setSubmitResult({
      dispatched: res.dispatched,
      needsActivation: res.needsActivation,
      deliveryNote: res.deliveryNote,
    });
  };

  return (
    <Section surface="navy" divider={false}>
      <SectionHeader
        eyebrow="Lead & Consultation Portal"
        title={
          <>
            Enquiry, Quote &amp;{" "}
            <span className="text-[#22D3EE]">Consultation Booking</span>
          </>
        }
        subtitle="Connect with our Chennai engineering team via Contact Form, Consultation Booking, WhatsApp, Click-to-Call, or Email."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Channels + Map */}
        <div className="lg:col-span-5 space-y-5">
          <Card variant="elevated" padding="md" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-white">
                Direct Contact Channels
              </h2>
              <button
                type="button"
                onClick={() => setLeadsOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2563EB]/20 hover:bg-[#2563EB]/35 border border-[#2563EB]/40 text-[11px] font-semibold text-[#22D3EE] cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Manage Leads</span>
              </button>
            </div>

            <div className="space-y-3.5 text-sm text-[#AAB8CA]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#22D3EE] shrink-0" />
                <a href={`tel:+${SITE_INFO.phoneRaw}`} className="text-white hover:text-[#22D3EE] font-semibold">
                  {SITE_INFO.phoneDisplay} (Click to Call)
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#22D3EE] shrink-0" />
                <a
                  href={buildMailtoEnquiryUrl("Business Enquiry - Nexus Creative", "Hello Nexus Creative,")}
                  className="text-white hover:text-[#22D3EE] break-all"
                >
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#22D3EE] shrink-0" />
                <span>{SITE_INFO.hours}</span>
              </div>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Button
                href={buildWhatsAppEnquiryUrl(formData.service)}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </Button>
              <Button
                href={`tel:+${SITE_INFO.phoneRaw}`}
                variant="secondary"
                size="md"
              >
                <Phone className="w-4 h-4" />
                <span>Click to Call</span>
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

        {/* Right: Contact Form & Consultation Booking */}
        <div className="lg:col-span-7">
          <Card variant="highlight" padding="lg">
            {/* Mode Switcher */}
            <div className="flex flex-wrap gap-2.5 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode("quote");
                  setSubmitResult(null);
                  setErrorMsg("");
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === "quote"
                    ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30"
                    : "bg-[#071426] text-[#AAB8CA] border border-[#2563EB]/30 hover:text-white"
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Project / Quote Enquiry</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("booking");
                  setSubmitResult(null);
                  setErrorMsg("");
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === "booking"
                    ? "bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30"
                    : "bg-[#071426] text-[#AAB8CA] border border-[#2563EB]/30 hover:text-white"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </button>
            </div>

            {submitResult ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {mode === "booking" ? "Consultation Request Logged!" : "Enquiry Received!"}
                </h3>
                <p className="text-sm text-[#AAB8CA] max-w-md mx-auto">
                  Thank you, <strong className="text-white">{formData.name}</strong>.{" "}
                  {submitResult.dispatched
                    ? `Your submission for ${formData.service} has been delivered to ${SITE_INFO.email}.`
                    : submitResult.needsActivation
                    ? `Your enquiry is saved. One-time FormSubmit activation was sent to ${SITE_INFO.email}; you can also send directly via WhatsApp or Email below.`
                    : `Your enquiry is saved (${submitResult.deliveryNote}). Send via WhatsApp or Email below for instant response.`}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Button
                    href={buildWhatsAppEnquiryUrl(
                      `${mode === "booking" ? "Consultation Booking" : "Enquiry"}: ${formData.service} - ${formData.name} (${formData.phone})`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    variant="whatsapp"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </Button>
                  {!submitResult.dispatched && (
                    <Button
                      href={buildMailtoEnquiryUrl(
                        `${mode === "booking" ? "Consultation Booking" : "Enquiry"}: ${formData.service}`,
                        `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nDetails: ${formData.message}`
                      )}
                      variant="secondary"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitResult(null);
                      setCaptchaAnswer("");
                      setFormData((p) => ({ ...p, message: "" }));
                    }}
                  >
                    New Submission
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website_url"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <h2 className="font-display text-2xl font-bold text-white mb-1">
                  {mode === "booking"
                    ? "Schedule a Free Consultation"
                    : "Send Your Project or IT Requirement"}
                </h2>
                <p className="text-xs text-[#AAB8CA] mb-4">
                  Protected with validation, honeypot, and rate-limiting.
                </p>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-sm text-white placeholder-[#AAB8CA]/50 focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-sm text-white placeholder-[#AAB8CA]/50 focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-sm text-white placeholder-[#AAB8CA]/50 focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                      Service / Product
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-sm text-white focus:outline-none focus:border-[#22D3EE]"
                    >
                      {SIX_SERVICE_PAGES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Custom POS & GST Billing Deployment">
                        Custom POS &amp; GST Billing Deployment
                      </option>
                      <option value="On-Site Network Survey">On-Site Network Survey</option>
                      <option value="IT AMC Support">24/7 IT AMC Support</option>
                    </select>
                  </div>
                </div>

                {mode === "booking" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#071426]/80 border border-[#2563EB]/30">
                    <div>
                      <label htmlFor="booking-date" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={formData.bookingDate}
                        onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#10243D] border border-[#2563EB]/35 text-xs text-white focus:outline-none focus:border-[#22D3EE]"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-slot" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                        Time Slot
                      </label>
                      <select
                        id="booking-slot"
                        value={formData.bookingSlot}
                        onChange={(e) => setFormData({ ...formData, bookingSlot: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#10243D] border border-[#2563EB]/35 text-xs text-white focus:outline-none focus:border-[#22D3EE]"
                      >
                        {CONSULTATION_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-mode" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                        Meeting Mode
                      </label>
                      <select
                        id="booking-mode"
                        value={formData.bookingMode}
                        onChange={(e) => setFormData({ ...formData, bookingMode: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#10243D] border border-[#2563EB]/35 text-xs text-white focus:outline-none focus:border-[#22D3EE]"
                      >
                        {CONSULTATION_MODES.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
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
                              ? "bg-[#2563EB] text-white border border-[#22D3EE]/50"
                              : "bg-[#071426] text-[#AAB8CA] border border-[#2563EB]/25 hover:border-[#22D3EE]/40"
                          }`}
                        >
                          {tl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#AAB8CA] mb-1.5">
                    Project Brief / Notes
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your website goals, POS store count, office size, or questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-sm text-white placeholder-[#AAB8CA]/50 focus:outline-none focus:border-[#22D3EE]"
                  />
                </div>

                {/* Spam Protection: Arithmetic Check + Human Confirmation */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2">
                    <label htmlFor="contact-captcha" className="text-xs text-[#AAB8CA]">
                      Spam Check: 4 + 3 =
                    </label>
                    <input
                      id="contact-captcha"
                      type="text"
                      inputMode="numeric"
                      value={captchaAnswer}
                      onChange={(e) => setCaptchaAnswer(e.target.value)}
                      placeholder="?"
                      required
                      className="w-16 px-2.5 py-1.5 rounded-lg bg-[#071426] border border-[#2563EB]/35 text-xs text-white text-center focus:outline-none focus:border-[#22D3EE]"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-[#AAB8CA] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={humanChecked}
                      onChange={(e) => setHumanChecked(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#22D3EE]"
                    />
                    <span>I confirm this is a genuine enquiry.</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-[#2563EB]/30 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {submitting
                      ? "Dispatching..."
                      : mode === "booking"
                      ? "Confirm Consultation Booking"
                      : "Submit Enquiry"}
                  </span>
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
