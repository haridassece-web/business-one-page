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
}

const STORAGE_KEY = "nexus_registered_leads_v1";
const WEB3_KEY_STORAGE = "nexus_web3forms_key_v1";
const ADMIN_EMAIL_STORAGE = "nexus_admin_email_v1";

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

export function getWeb3FormsKey(): string {
  try {
    return localStorage.getItem(WEB3_KEY_STORAGE) || "a3c94291-7299-4d69-b5f7-876b32b851bf";
  } catch {
    return "a3c94291-7299-4d69-b5f7-876b32b851bf";
  }
}

export function getAdminEmail(): string {
  try {
    return localStorage.getItem(ADMIN_EMAIL_STORAGE) || SITE_INFO.email;
  } catch {
    return SITE_INFO.email;
  }
}

export interface SubmitEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  category: string;
  service: string;
  message: string;
}

/**
 * Dispatches an enquiry to Web3Forms + fallback PHP endpoint and stores it in localStorage.
 */
export async function submitEnquiry(payload: SubmitEnquiryPayload): Promise<{
  lead: RegisteredLead;
  dispatched: boolean;
}> {
  const newLead: RegisteredLead = {
    id: `NEX-${Date.now().toString().slice(-6)}`,
    ...payload,
    submittedAt: new Date().toLocaleString(),
    status: "New",
    emailSent: false,
  };

  const current = loadLeads();
  saveLeads([newLead, ...current]);

  let dispatched = false;
  const apiKey = getWeb3FormsKey();
  const adminEmail = getAdminEmail();

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: apiKey,
        subject: `New Enquiry: ${payload.name} - ${payload.service || payload.category}`,
        from_name: "Nexus Creative Portal",
        to_email: adminEmail,
        ...payload,
      }),
    });
    const data = await res.json();
    if (data?.success) dispatched = true;
  } catch {
    // Fallback below
  }

  if (!dispatched) {
    try {
      const pRes = await fetch("./send-email.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, admin_email: adminEmail }),
      });
      if (pRes.ok) {
        const pData = await pRes.json();
        if (pData?.success) dispatched = true;
      }
    } catch {
      // Static hosts do not execute PHP; local lead is preserved
    }
  }

  newLead.emailSent = dispatched;
  const updated = [newLead, ...loadLeads().filter((l) => l.id !== newLead.id)];
  saveLeads(updated);

  return { lead: newLead, dispatched };
}

export function buildWhatsAppEnquiryUrl(serviceName?: string): string {
  const text = serviceName
    ? `Hello Nexus Creative! I would like a quote/consultation for ${serviceName}.`
    : "Hello Nexus Creative! I would like to discuss a project or IT infrastructure requirement.";
  return `${SITE_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}
