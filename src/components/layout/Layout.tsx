import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BilingualChatbot from "../BilingualChatbot";
import EnquiryManagerModal from "../EnquiryManagerModal";

export default function Layout() {
  const { pathname } = useLocation();
  const [leadsModalOpen, setLeadsModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#04091a] text-slate-100">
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
      <BilingualChatbot />
      <EnquiryManagerModal open={leadsModalOpen} onClose={() => setLeadsModalOpen(false)} />
    </div>
  );
}
