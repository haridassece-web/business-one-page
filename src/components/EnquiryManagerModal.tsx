import React, { useState, useEffect } from "react";
import { X, Download, MessageCircle, Search, Trash2, CheckCircle2 } from "lucide-react";
import { RegisteredLead, loadLeads, saveLeads } from "../utils/enquiries";

interface EnquiryManagerModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EnquiryManagerModal({ open, onClose }: EnquiryManagerModalProps) {
  const [leads, setLeads] = useState<RegisteredLead[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) {
      setLeads(loadLeads());
    }
  }, [open]);

  if (!open) return null;

  const filtered = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(query.toLowerCase()) ||
      l.email.toLowerCase().includes(query.toLowerCase()) ||
      l.phone.includes(query) ||
      l.service.toLowerCase().includes(query.toLowerCase())
  );

  const updateStatus = (id: string, status: RegisteredLead["status"]) => {
    const next = leads.map((l) => (l.id === id ? { ...l, status } : l));
    setLeads(next);
    saveLeads(next);
  };

  const deleteLead = (id: string) => {
    const next = leads.filter((l) => l.id !== id);
    setLeads(next);
    saveLeads(next);
  };

  const exportCsv = () => {
    if (leads.length === 0) return;
    const headers = [
      "Lead ID",
      "Name",
      "Email",
      "Phone",
      "Category",
      "Service",
      "Message",
      "Submitted At",
      "Status",
      "Email Sent",
    ];
    const rows = leads.map((l) => [
      `"${l.id}"`,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${l.category.replace(/"/g, '""')}"`,
      `"${l.service.replace(/"/g, '""')}"`,
      `"${l.message.replace(/"/g, '""')}"`,
      `"${l.submittedAt}"`,
      `"${l.status}"`,
      `"${l.emailSent ? "Yes" : "Local Only"}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nexus-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="w-full max-w-4xl max-h-[88vh] rounded-2xl bg-[#071128] border border-blue-500/35 shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-[#04091a] border-b border-blue-500/25 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Enquiry &amp; Lead Management
            </h2>
            <p className="text-xs text-slate-400">
              {leads.length} stored enquiries · Export CSV or follow up via WhatsApp
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={exportCsv}
              disabled={leads.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/25 hover:bg-blue-600/40 border border-blue-400/30 text-xs font-semibold text-cyan-200 disabled:opacity-40 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry manager"
              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 border-b border-blue-500/15 bg-[#04091a]/50">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search enquiries by name, email, phone, or service..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#071128] border border-blue-500/25 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No enquiries recorded yet. Submissions from the Contact form appear here automatically.
            </div>
          ) : (
            filtered.map((lead) => (
              <div
                key={lead.id}
                className="p-4 rounded-xl bg-[#04091a]/90 border border-blue-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono-code text-cyan-400">{lead.id}</span>
                    <span className="text-sm font-bold text-white">{lead.name}</span>
                    {lead.emailSent && (
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" /> Dispatched
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-300">
                    {lead.phone} · {lead.email}
                  </div>
                  <div className="text-xs text-blue-300">
                    {lead.category} — {lead.service}
                  </div>
                  {lead.message && (
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{lead.message}</p>
                  )}
                  <div className="text-[11px] text-slate-500">{lead.submittedAt}</div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      updateStatus(lead.id, e.target.value as RegisteredLead["status"])
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-[#071128] border border-blue-500/30 text-xs text-white"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Closed">Closed</option>
                  </select>
                  <a
                    href={`https://wa.me/91${lead.phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(
                      `Hi ${lead.name}, thank you for contacting Nexus Creative regarding ${lead.service}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300"
                    title="Reply on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => deleteLead(lead.id)}
                    aria-label={`Delete ${lead.name}`}
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
