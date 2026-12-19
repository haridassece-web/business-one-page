import { SITE_INFO } from "../data/siteConfig";

export interface RegisteredLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  service: string;
  message: string;
  submittedAt: string;
  status: "New" | "Contacted" | "Scheduled" | "Closed";
  emailSent?: boolean;
  deliveryNote?: string;
}

const STORAGE_KEY = "nexus_registered_leads_v1";
const COOLDOWN_KEY = "nexus_last_submit_ts";
const WEB3_KEY_STORAGE = "nexus_web3forms_key_v1";
const ADMIN_EMAIL_STORAGE = "nexus_admin_email_v1";
const COOLDOWN_MS = 20_000;

export function loadLeads(): RegisteredLead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RegisteredLead[]) : [];
  } catch {
    return [];
  }
}

export function saveLeads(leads: RegisteredLead[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota issues
  }
}

export function getAdminEmail(): string {
  try {
    return localStorage.getItem(ADMIN_EMAIL_STORAGE) || SITE_INFO.email;
  } catch {
    return SITE_INFO.email;
  }
}

export function getCustomWeb3FormsKey(): string {
  try {
    const envKey = (import.meta as unknown as { env?: Record<string, string> }).env
      ?.VITE_WEB3FORMS_KEY;
    return localStorage.getItem(WEB3_KEY_STORAGE) || envKey || "";
  } catch {
    return "";
  }
}

export function checkSpamCooldown(): number {
  try {
    const last = Number(sessionStorage.getItem(COOLDOWN_KEY) || "0");
    const elapsed = Date.now() - last;
    if (last && elapsed < COOLDOWN_MS) {
      return Math.ceil((COOLDOWN_MS - elapsed) / 1000);
    }
    return 0;
  } catch {
    return 0;
  }
}

export function validateLeadInput(input: {
  name: string;
  email: string;
  phone: string;
  honeypot?: string;
}): string | null {
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return "Spam check failed.";
  }
  if (!input.name.trim() || input.name.trim().length < 2) {
    return "Please enter your full name (at least 2 characters).";
  }
  const digits = input.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Please enter a valid 10-digit mobile or WhatsApp number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    return "Please enter a valid email address.";
  }
  const waitSecs = checkSpamCooldown();
  if (waitSecs > 0) {
    return `Please wait ${waitSecs} seconds before submitting another enquiry.`;
  }
  return null;
}

export interface SubmitEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  category: string;
  service: string;
  message: string;
  honeypot?: string;
}

/**
 * Dispatches an enquiry to FormSubmit (Haridass@nexuscreative.site), optional Web3Forms,
 * and fallback PHP endpoint, while saving a local copy in localStorage.
 */
export async function submitEnquiry(payload: SubmitEnquiryPayload): Promise<{
  lead: RegisteredLead;
  dispatched: boolean;
  needsActivation: boolean;
  deliveryNote: string;
}> {
  try {
    sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    // Ignore sessionStorage errors
  }

  const newLead: RegisteredLead = {
    id: `NEX-${Date.now().toString().slice(-6)}`,
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    category: payload.category,
    service: payload.service,
    message: payload.message,
    submittedAt: new Date().toLocaleString(),
    status: "New",
    emailSent: false,
  };

  saveLeads([newLead, ...loadLeads()]);

  let dispatched = false;
  let needsActivation = false;
  let deliveryNote = "Saved locally";
  const adminEmail = getAdminEmail();

  // 1. Primary: FormSubmit AJAX endpoint for Haridass@nexuscreative.site
  try {
    const form = new FormData();
    form.append("name", payload.name);
    form.append("email", payload.email);
    form.append("phone", payload.phone);
    form.append("category", payload.category);
    form.append("service", payload.service);
    form.append("message", payload.message || "No additional notes");
    form.append("_subject", `New Enquiry: ${payload.name} - ${payload.service}`);
    form.append("_template", "table");
    form.append("_captcha", "false");

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(adminEmail)}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: form,
    });
    const data = await res.json();
    if (data?.success === "true" || data?.success === true) {
      dispatched = true;
      deliveryNote = `Email delivered to ${adminEmail}`;
    } else if (
      typeof data?.message === "string" &&
      data.message.toLowerCase().includes("activation")
    ) {
      needsActivation = true;
      deliveryNote = `FormSubmit activation email pending for ${adminEmail}`;
    }
  } catch {
    // Try secondary endpoints below
  }

  // 2. Optional Web3Forms if a custom key is configured
  const web3Key = getCustomWeb3FormsKey();
  if (!dispatched && web3Key) {
    try {
      const wRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `New Enquiry: ${payload.name} - ${payload.service}`,
          from_name: "Nexus Creative Portal",
          to_email: adminEmail,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          category: payload.category,
          service: payload.service,
          message: payload.message,
        }),
      });
      const wData = await wRes.json();
      if (wData?.success) {
        dispatched = true;
        deliveryNote = `Dispatched via Web3Forms to ${adminEmail}`;
      }
    } catch {
      // Fallback below
    }
  }

  // 3. Fallback PHP endpoint (for cPanel / WordPress hosting)
  if (!dispatched) {
    try {
      const pRes = await fetch("./send-email.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, admin_email: adminEmail }),
      });
      if (pRes.ok) {
        const pData = await pRes.json();
        if (pData?.success) {
          dispatched = true;
          deliveryNote = `Dispatched via server mail to ${adminEmail}`;
        }
      }
    } catch {
      // Static hosts do not execute PHP
    }
  }

  newLead.emailSent = dispatched;
  newLead.deliveryNote = deliveryNote;
  const updated = [newLead, ...loadLeads().filter((l) => l.id !== newLead.id)];
  saveLeads(updated);

  return { lead: newLead, dispatched, needsActivation, deliveryNote };
}

export function buildWhatsAppEnquiryUrl(serviceName?: string): string {
  const text = serviceName
    ? `Hello Nexus Creative! I would like a quote/consultation for ${serviceName}.`
    : "Hello Nexus Creative! I would like to discuss a project or IT infrastructure requirement.";
  return `${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoEnquiryUrl(subject: string, body: string): string {
  return `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
