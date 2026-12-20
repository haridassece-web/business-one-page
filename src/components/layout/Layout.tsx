import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BilingualChatbot from "../BilingualChatbot";
import EnquiryManagerModal from "../EnquiryManagerModal";
import { buildWhatsAppEnquiryUrl } from "../../utils/enquiries";

export default function Layout() {
  const { pathname } = useLocation();
  const [leadsModalOpen, setLeadsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#071426] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-500 focus:text-black focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer onOpenLeadsAdmin={() => setLeadsModalOpen(true)} />

      {/* Floating WhatsApp Quick Contact */}
      <a
        href={buildWhatsAppEnquiryUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xl shadow-emerald-950/50 border border-emerald-300/40 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      <BilingualChatbot />
      <EnquiryManagerModal open={leadsModalOpen} onClose={() => setLeadsModalOpen(false)} />
    </div>
  );
}
