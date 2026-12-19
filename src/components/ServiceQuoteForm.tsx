import React, { useState } from "react";
import { Send, CheckCircle2, MessageCircle, PhoneCall, Mail } from "lucide-react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { SITE_INFO } from "../data/siteConfig";
import {
  submitEnquiry,
  validateLeadInput,
  buildWhatsAppEnquiryUrl,
  buildMailtoEnquiryUrl,
} from "../utils/enquiries";

interface ServiceQuoteFormProps {
  serviceTitle: string;
  division: string;
}

export default function ServiceQuoteForm({
  serviceTitle,
  division,
}: ServiceQuoteFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    dispatched: boolean;
    needsActivation: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const validationError = validateLeadInput({ name, email, phone, honeypot });
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    if (captchaInput.trim() !== "7") {
      setErrorMsg("Spam check: Please answer 4 + 3 = 7.");
      return;
    }

    setSubmitting(true);
    const res = await submitEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category: division,
      service: serviceTitle,
      message: notes.trim() || `Requested quote for ${serviceTitle}`,
      honeypot,
    });
    setSubmitting(false);
    setResult({ dispatched: res.dispatched, needsActivation: res.needsActivation });
  };

  return (
    <Card variant="highlight" padding="md" className="space-y-4">
      <div>
        <div className="text-[11px] font-mono-code uppercase tracking-widest text-[#22D3EE] mb-1">
          Service Quote Form
        </div>
        <h3 className="font-display text-xl font-bold text-white">
          Get Quote: {serviceTitle}
        </h3>
      </div>

      {result ? (
        <div className="p-4 rounded-xl bg-[#071426] border border-emerald-400/35 space-y-3 text-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
          <div className="text-sm font-bold text-white">Quote Request Logged!</div>
          <p className="text-xs text-[#AAB8CA]">
            {result.dispatched
              ? `Delivered directly to ${SITE_INFO.email}.`
              : result.needsActivation
              ? `Saved locally. Confirm FormSubmit activation in ${SITE_INFO.email}, or send via WhatsApp / Email below.`
              : `Saved locally. Use WhatsApp or Email below for instant response.`}
          </p>
          <div className="flex flex-col gap-2">
            <Button
              href={buildWhatsAppEnquiryUrl(`${serviceTitle} - ${name} (${phone})`)}
              target="_blank"
              rel="noreferrer"
              variant="whatsapp"
              size="sm"
              className="w-full"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Send on WhatsApp</span>
            </Button>
            {!result.dispatched && (
              <Button
                href={buildMailtoEnquiryUrl(
                  `Quote Request: ${serviceTitle}`,
                  `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nNotes: ${notes}`
                )}
                variant="secondary"
                size="sm"
                className="w-full"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open Email Client</span>
              </Button>
            )}
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setNotes("");
                setCaptchaInput("");
              }}
              className="text-xs text-[#22D3EE] hover:underline cursor-pointer pt-1"
            >
              Request another quote
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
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

          {errorMsg && (
            <div className="p-2.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200">
              {errorMsg}
            </div>
          )}

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name *"
            required
            className="w-full px-3 py-2 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-xs text-white placeholder-[#AAB8CA]/60 focus:outline-none focus:border-[#22D3EE]"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile / WhatsApp Number *"
            required
            className="w-full px-3 py-2 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-xs text-white placeholder-[#AAB8CA]/60 focus:outline-none focus:border-[#22D3EE]"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address *"
            required
            className="w-full px-3 py-2 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-xs text-white placeholder-[#AAB8CA]/60 focus:outline-none focus:border-[#22D3EE]"
          />
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Brief scope (e.g. pages, cameras, users)..."
            className="w-full px-3 py-2 rounded-xl bg-[#071426] border border-[#2563EB]/35 text-xs text-white placeholder-[#AAB8CA]/60 focus:outline-none focus:border-[#22D3EE]"
          />
          <div className="flex items-center gap-2">
            <label htmlFor="svc-captcha" className="text-xs text-[#AAB8CA] shrink-0">
              Spam Check: 4 + 3 =
            </label>
            <input
              id="svc-captcha"
              type="text"
              inputMode="numeric"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              placeholder="?"
              required
              className="w-16 px-2.5 py-1.5 rounded-lg bg-[#071426] border border-[#2563EB]/35 text-xs text-white text-center focus:outline-none focus:border-[#22D3EE]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-[#2563EB]/25 disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? "Sending..." : "Request Service Quote"}</span>
          </button>
        </form>
      )}

      {/* Direct Click-to-Call, WhatsApp & Email */}
      <div className="pt-3 border-t border-[#2563EB]/25 grid grid-cols-3 gap-2">
        <a
          href={`tel:+${SITE_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-[#071426] hover:bg-[#173254] border border-[#2563EB]/30 text-[11px] font-semibold text-white"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#22D3EE]" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppEnquiryUrl(serviceTitle)}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-[11px] font-semibold text-emerald-300"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <a
          href={buildMailtoEnquiryUrl(
            `Enquiry: ${serviceTitle}`,
            `Hi Nexus Creative,\n\nI would like a quote for ${serviceTitle}.`
          )}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-[#071426] hover:bg-[#173254] border border-[#2563EB]/30 text-[11px] font-semibold text-white"
        >
          <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
          <span>Email</span>
        </a>
      </div>
    </Card>
  );
}
