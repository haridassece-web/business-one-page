import React, { useState } from "react";
import { MessageSquare, X, Send, Languages, MessageCircle } from "lucide-react";
import { SITE_INFO } from "../data/siteConfig";

type Lang = "en" | "ta";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
}

const COPY = {
  en: {
    title: "Nexus Assistant",
    subtitle: "English / தமிழ் Support",
    greeting:
      "Vanakkam! Welcome to Nexus Creative Chennai. Ask about Web Development, 3D Hubs, Billing Software, Network/CCTV, or Pricing.",
    placeholder: "Type your question...",
    quickPrompts: [
      { label: "Web & 3D Pricing", query: "What are your website and 3D web services?" },
      { label: "Network & CCTV", query: "Tell me about Cisco, Fortinet firewall & CCTV setup" },
      { label: "Billing Software", query: "How does your GST Billing & Invoice Hub work?" },
      { label: "Contact / Office", query: "Where is your Chennai office located?" },
    ],
    whatsappCta: "Chat on WhatsApp",
  },
  ta: {
    title: "நெக்ஸஸ் உதவியாளர்",
    subtitle: "தமிழ் / English உதவி",
    greeting:
      "வணக்கம்! Nexus Creative சென்னைக்கு வரவேற்கிறோம். இணையதள வடிவமைப்பு, 3D WebGL, பில்லிங் மென்பொருள், நெட்வொர்க்/CCTV அல்லது கட்டணம் பற்றி கேளுங்கள்.",
    placeholder: "உங்கள் கேள்வியை தட்டச்சு செய்க...",
    quickPrompts: [
      { label: "வெப்சைட் & 3D", query: "வெப்சைட் மற்றும் 3D சேவைகள் பற்றி சொல்லுங்கள்" },
      { label: "நெட்வொர்க் & CCTV", query: "நெட்வொர்க், ஃபயர்வால் மற்றும் CCTV பற்றி" },
      { label: "பில்லிங் சாப்ட்வேர்", query: "GST பில்லிங் சாப்ட்வேர் எப்படி வேலை செய்கிறது?" },
      { label: "முகவரி & தொடர்பு", query: "உங்கள் சென்னை அலுவலக முகவரி என்ன?" },
    ],
    whatsappCta: "WhatsApp-ல் பேசவும்",
  },
};

function getBotReply(input: string, lang: Lang): string {
  const q = input.toLowerCase();
  const isNetwork =
    q.includes("network") ||
    q.includes("router") ||
    q.includes("firewall") ||
    q.includes("cctv") ||
    q.includes("amc") ||
    q.includes("fiber") ||
    q.includes("நெட்வொர்க்") ||
    q.includes("ஃபயர்வால்");
  const isBilling =
    q.includes("bill") ||
    q.includes("invoice") ||
    q.includes("gst") ||
    q.includes("pos") ||
    q.includes("பில்லிங்");
  const isWeb =
    q.includes("web") ||
    q.includes("3d") ||
    q.includes("seo") ||
    q.includes("design") ||
    q.includes("marketing") ||
    q.includes("வெப்சைட்");
  const isContact =
    q.includes("address") ||
    q.includes("location") ||
    q.includes("chennai") ||
    q.includes("phone") ||
    q.includes("contact") ||
    q.includes("முகவரி");

  if (lang === "ta") {
    if (isNetwork) {
      return `நாங்கள் Cisco/MikroTik ரூட்டர்கள், Fortinet/Sophos ஃபயர்வால்கள், Cat6A/Fiber கேபிலிங், 4K CCTV மற்றும் 24/7 IT AMC சேவைகளை வழங்குகிறோம். இலவச தள ஆய்வுக்கு ${SITE_INFO.phoneDisplay} எண்ணில் அழைக்கவும்.`;
    }
    if (isBilling) {
      return "எங்கள் Nexus GST Billing Hub 60+ துறைகளுக்கு (சூப்பர்மார்க்கெட், பார்மசி, உணவகம்) 58mm/80mm பிரிண்ட், PDF மற்றும் WhatsApp பில் பகிர்வு வசதியுடன் தயாராக உள்ளது. Products பக்கத்தில் நேரடியாக முயற்சி செய்யலாம்!";
    }
    if (isWeb) {
      return "React 19, Three.js 3D வெப்சைட்கள், SEO மற்றும் Digital Marketing சேவைகளை 0.8 வினாடிகளுக்குள் லோட் ஆகும் வகையில் உருவாக்குகிறோம். 7–14 நாட்களில் வெப்சைட் தயாராகும்.";
    }
    if (isContact) {
      return `எங்கள் அலுவலகம்: ${SITE_INFO.address}. தொலைபேசி / WhatsApp: ${SITE_INFO.phoneDisplay}, மின்னஞ்சல்: ${SITE_INFO.email}`;
    }
    return `நன்றி! மேலும் விவரங்களுக்கு அல்லது உடனடி கட்டண விவரங்களுக்கு ${SITE_INFO.phoneDisplay} என்ற WhatsApp எண்ணில் தொடர்பு கொள்ளவும்.`;
  }

  if (isNetwork) {
    return `We deploy Cisco & MikroTik routers, Fortinet/Sophos firewalls, Cat6A/Fiber cabling, 4K PoE CCTV, and 24/7 IT AMC across Chennai. Call ${SITE_INFO.phoneDisplay} to book an on-site survey.`;
  }
  if (isBilling) {
    return "Our Nexus GST Billing & Invoice Hub supports 60+ business categories with instant PDF export, 58mm/80mm thermal receipts, barcode inventory, and WhatsApp sharing. Try it live on the Products page!";
  }
  if (isWeb) {
    return "We engineer sub-0.8s React 19 websites, interactive 3D WebGL hubs, and ROI-focused SEO & Google/Meta Ads. Standard corporate sites launch in 7–14 days.";
  }
  if (isContact) {
    return `Chennai HQ: ${SITE_INFO.address}. Call / WhatsApp: ${SITE_INFO.phoneDisplay} or email ${SITE_INFO.email}.`;
  }
  return `Thanks for reaching out! Share your requirement via our Contact page or message us directly on WhatsApp (${SITE_INFO.phoneDisplay}) for a fast quote.`;
}

export default function BilingualChatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "init", sender: "bot", text: COPY.en.greeting },
  ]);

  const t = COPY[lang];

  const switchLang = (nextLang: Lang) => {
    setLang(nextLang);
    setMessages([{ id: `init-${nextLang}`, sender: "bot", text: COPY[nextLang].greeting }]);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: "user", text: trimmed };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: getBotReply(trimmed, lang),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="w-[340px] sm:w-[370px] rounded-2xl bg-[#071128] border border-cyan-400/40 shadow-2xl shadow-black/70 overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-4 py-3 bg-[#04091a] border-b border-blue-500/25 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t.title}</span>
              </div>
              <div className="text-[11px] text-cyan-300">{t.subtitle}</div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => switchLang(lang === "en" ? "ta" : "en")}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/30 text-xs font-semibold text-cyan-200 cursor-pointer"
                title="Switch Language (English / தமிழ்)"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{lang === "en" ? "தமிழ்" : "ENG"}</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="p-3.5 space-y-2.5 max-h-72 overflow-y-auto bg-[#04091a]/60">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-[#0b1938] border border-blue-500/25 text-slate-200"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Quick Prompts */}
            <div className="pt-1 flex flex-wrap gap-1.5">
              {t.quickPrompts.map((qp) => (
                <button
                  key={qp.label}
                  type="button"
                  onClick={() => sendMessage(qp.query)}
                  className="px-2.5 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/25 text-[11px] text-cyan-200 cursor-pointer transition-colors"
                >
                  {qp.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input + WhatsApp Bar */}
          <div className="p-3 bg-[#04091a] border-t border-blue-500/20 space-y-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                className="flex-1 px-3 py-2 rounded-xl bg-[#071128] border border-blue-500/30 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.whatsappCta}</span>
            </a>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open bilingual assistant"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs font-bold shadow-xl shadow-blue-600/35 border border-cyan-300/40 cursor-pointer transition-transform hover:scale-105"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Ask Nexus (EN / தமிழ்)</span>
        </button>
      )}
    </div>
  );
}
