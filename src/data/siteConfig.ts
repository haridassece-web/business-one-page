export interface ServicePageData {
  slug: string;
  title: string;
  shortTitle: string;
  division: "Digital Solutions" | "Network Infrastructure";
  tagline: string;
  description: string;
  heroMetric: string;
  deliverables: string[];
  technologies: string[];
  useCases: string[];
  faq: { q: string; a: string }[];
}

export const SITE_INFO = {
  brandName: "Nexus Creative",
  tagline: "Connecting Businesses. Empowering Growth.",
  phoneDisplay: "+91 70102 31792",
  phoneRaw: "917010231792",
  whatsappUrl: "https://wa.me/917010231792",
  email: "Haridass@nexuscreative.site",
  website: "https://www.nexuscreative.site/",
  address:
    "Plot 11, S1, 2nd Floor, Greenwood Apartment, Navasakthi Nagar, Noombal Road, Chennai - 600077, Tamil Nadu, India",
  hours: "Monday – Sunday: 24/7 Support & Operations",
  founder: "Haridass",
};

export const SIX_SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "web-development",
    title: "Web Development & 3D WebGL",
    shortTitle: "Web & 3D Apps",
    division: "Digital Solutions",
    tagline: "Sub-second React, TypeScript & interactive Three.js web experiences engineered to convert.",
    description:
      "We architect fast, accessible, and SEO-ready websites, SaaS portals, and interactive 3D WebGL product showcases tailored for modern businesses in Chennai and worldwide.",
    heroMetric: "< 0.8s Global LCP",
    deliverables: [
      "Custom React 19 / TypeScript & Next-gen SPA/SSR Architecture",
      "Interactive 3D WebGL & Three.js Product Showcases",
      "Responsive Mobile-First UI/UX Design Systems",
      "E-Commerce Storefronts & Payment Gateway Integration (Razorpay / Stripe)",
      "Technical SEO, Schema.org JSON-LD & 95+ Core Web Vitals",
    ],
    technologies: ["React 19", "TypeScript", "Three.js", "Tailwind CSS", "Vite", "Node.js"],
    useCases: [
      "Corporate flagship websites & lead-generation landing pages",
      "Interactive 3D technology hubs & product configurators",
      "Custom client portals, booking engines & SaaS dashboards",
    ],
    faq: [
      {
        q: "How fast can Nexus Creative launch a custom business website?",
        a: "Standard corporate websites launch within 7 to 14 days, while custom web applications and 3D WebGL experiences typically take 3 to 5 weeks.",
      },
      {
        q: "Are websites mobile-friendly and SEO optimized?",
        a: "Yes. Every build follows mobile-first responsive breakpoints, semantic HTML, structured data, and Core Web Vitals optimization.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Technical SEO",
    shortTitle: "SEO & Marketing",
    division: "Digital Solutions",
    tagline: "Data-driven Google Ads, Meta funnels & technical SEO built for measurable ROI.",
    description:
      "Turn search intent and social attention into qualified sales leads with precision Google Search campaigns, local Chennai SEO, and conversion-rate optimization.",
    heroMetric: "3.8x Avg. ROAS",
    deliverables: [
      "Technical SEO Audits, Indexing & Schema Markup",
      "Google Search, Display & Local Map Pack Optimization",
      "Meta (Instagram & Facebook) Lead Generation Funnels",
      "GA4 Server-Side Tracking & Conversion Telemetry",
      "Monthly Performance Reporting & Creative Iteration",
    ],
    technologies: ["Google Ads", "Google Search Console", "GA4", "Meta Ads", "Schema.org"],
    useCases: [
      "Local service businesses ranking in Chennai & Tamil Nadu",
      "B2B lead generation pipelines with WhatsApp & CRM routing",
      "E-commerce ROAS scaling and retargeting funnels",
    ],
    faq: [
      {
        q: "Do you handle both organic SEO and paid Google/Meta ads?",
        a: "Yes. We combine long-term technical SEO & Google Business Profile growth with immediate paid acquisition campaigns.",
      },
    ],
  },
  {
    slug: "network-routing-switching",
    title: "Enterprise Routing & Managed Switching",
    shortTitle: "Routers & Switches",
    division: "Network Infrastructure",
    tagline: "Zero-drop Cisco & MikroTik routing, dual-WAN failover & segmented L2/L3 switching.",
    description:
      "Eliminate office downtime and Wi-Fi bottlenecks with professionally engineered routers, managed Gigabit/10G switches, 802.1Q VLANs, and multi-branch VPNs.",
    heroMetric: "99.99% Uptime SLA",
    deliverables: [
      "Enterprise Router Supply, Commissioning & Dual-WAN Failover",
      "Managed L2/L3 Switch Deployment & PoE+ Power Budgeting",
      "802.1Q VLAN Segmentation (Guest, Staff, VoIP, CCTV)",
      "Site-to-Site IPsec / WireGuard Branch VPN Tunnels",
      "QoS Bandwidth Shaping & Packet Loss Diagnostics",
    ],
    technologies: ["Cisco Catalyst", "MikroTik", "Ubiquiti UniFi", "DrayTek", "OSPF / BGP"],
    useCases: [
      "Multi-floor corporate offices and IT parks",
      "Warehouses, clinics & retail chains needing branch VPNs",
      "High-density Wi-Fi 6 / Wi-Fi 6E campus deployments",
    ],
    faq: [
      {
        q: "Can you configure dual-ISP automatic failover so our internet never drops?",
        a: "Yes. We configure active-backup or load-balanced dual-WAN routers so traffic switches seamlessly within seconds if one ISP goes down.",
      },
    ],
  },
  {
    slug: "cybersecurity-firewalls",
    title: "Next-Gen Firewalls & Cybersecurity",
    shortTitle: "Firewalls & Security",
    division: "Network Infrastructure",
    tagline: "Fortinet, Sophos & pfSense perimeter defense against ransomware, intrusions & leaks.",
    description:
      "Protect your business network with hardware next-generation firewalls, deep packet inspection, SSL VPN remote access, and zero-trust VLAN policies.",
    heroMetric: "Zero-Trust Defense",
    deliverables: [
      "Fortinet FortiGate, Sophos XGS & pfSense Deployment",
      "Intrusion Prevention (IPS) & Web/Application Filtering",
      "Secure SSL / IPsec Remote Worker VPN Access",
      "Network Access Control & Port Hardening Audits",
      "Automated Firmware Patching & Threat Telemetry Alerts",
    ],
    technologies: ["Fortinet FortiGate", "Sophos XGS", "pfSense", "Zero-Trust", "IPsec SSL"],
    useCases: [
      "Finance, healthcare & legal offices with strict data compliance",
      "Hybrid teams needing encrypted remote access to office servers",
      "Businesses replacing basic ISP modems with enterprise firewalls",
    ],
    faq: [
      {
        q: "Do you supply hardware as well as installation?",
        a: "Yes, we handle end-to-end hardware procurement, licensing, rack mounting, policy setup, and ongoing maintenance.",
      },
    ],
  },
  {
    slug: "cctv-surveillance",
    title: "Commercial CCTV & Surveillance Systems",
    shortTitle: "CCTV & Security",
    division: "Network Infrastructure",
    tagline: "4K IP optics, color night-vision, centralized NVR recording & 24/7 mobile viewing.",
    description:
      "Complete premise security for offices, factories, apartments, and retail showrooms with PoE IP cameras, RAID-backed NVR storage, and encrypted remote monitoring.",
    heroMetric: "24/7 4K Monitoring",
    deliverables: [
      "On-Site Blind-Spot Mapping & Camera Placement Design",
      "HD / 4K PoE IP Cameras with Infrared & Color Night Vision",
      "Centralized NVR / VMS Storage with Retention Sizing",
      "AI Motion Alerts & Mobile App Remote Viewing Setup",
      "Dedicated Isolated CCTV VLAN for Cyber Protection",
    ],
    technologies: ["Hikvision", "Dahua", "CP Plus", "Uniview", "PoE+ NVR"],
    useCases: [
      "Commercial offices, warehouses & manufacturing floors",
      "Retail stores, restaurants & multi-unit residential apartments",
      "Perimeter gate security and license-plate monitoring",
    ],
    faq: [
      {
        q: "Can I view all office cameras live from my smartphone?",
        a: "Yes. We configure secure encrypted mobile and desktop viewing apps with motion alerts and playback access.",
      },
    ],
  },
  {
    slug: "structured-cabling-amc",
    title: "Structured Cabling, Fiber & 24/7 IT AMC",
    shortTitle: "Cabling & IT AMC",
    division: "Network Infrastructure",
    tagline: "Certified Cat6A/Fiber backbones, clean server racks & 24/7 Annual Maintenance Contracts.",
    description:
      "Clean, labeled, Fluke-ready Cat6A & fiber optic cabling paired with organized server racks and proactive 24/7 IT AMC support across Chennai.",
    heroMetric: "10 Gbps Backbone",
    deliverables: [
      "Cat6 / Cat6A / Cat7 Copper & Optical Fiber Cabling",
      "Server Rack Dressing, Patch Panel Termination & Port Labeling",
      "Single-Mode & Multi-Mode Fiber Splicing & OTDR Testing",
      "Preventive Quarterly Hardware Audits & UPS Checks",
      "24/7 Emergency On-Site & Remote IT AMC Support",
    ],
    technologies: ["Cat6A", "OM3/OM4 Fiber", "42U Racks", "Patch Panels", "24/7 AMC"],
    useCases: [
      "New office fit-outs and server room relocations in Chennai",
      "Replacing messy, unlabelled network closets with clean racks",
      "Ongoing IT infrastructure AMC for SMEs and enterprises",
    ],
    faq: [
      {
        q: "Do you offer on-site technical surveys before quoting?",
        a: "Yes! We provide on-site technical surveys in and around Chennai to measure cable runs, rack space, and Wi-Fi coverage before issuing a transparent quote.",
      },
    ],
  },
];

export const INDUSTRIES_DATA = [
  {
    id: "retail-pos",
    name: "Retail, Supermarkets & FMCG",
    icon: "🛒",
    summary: "GST POS billing, barcode inventory, multi-counter LAN & HD CCTV coverage.",
    solutions: [
      "60+ sector Billing & Invoice Hub with 58mm/80mm thermal printing",
      "Dual-WAN internet failover so card/UPI checkouts never stall",
      "Cash-counter & aisle IP CCTV with 30–90 day NVR retention",
    ],
  },
  {
    id: "healthcare",
    name: "Hospitals, Clinics & Pharmacies",
    icon: "🏥",
    summary: "HIPAA-minded network segmentation, pharmacy billing & zero-downtime Wi-Fi.",
    solutions: [
      "Isolated VLANs separating patient guest Wi-Fi from clinic records",
      "Fast batch/expiry-ready pharmacy GST invoicing software",
      "24/7 IT AMC support with rapid emergency hardware replacement",
    ],
  },
  {
    id: "corporate-it",
    name: "Corporate Offices & IT Parks",
    icon: "🏢",
    summary: "High-density Wi-Fi 6, Fortinet firewalls, clean 42U racks & flagship web presence.",
    solutions: [
      "Cat6A / fiber optic structured cabling & labeled patch panels",
      "Fortinet / Sophos firewall + encrypted SSL VPN for hybrid staff",
      "Custom React web portals & SEO growth campaigns",
    ],
  },
  {
    id: "logistics-warehousing",
    name: "Logistics, Cargo & Warehousing",
    icon: "🚚",
    summary: "Long-range warehouse Wi-Fi, perimeter CCTV, fleet dashboards & dispatch portals.",
    solutions: [
      "High-bay AP coverage for handheld barcode & dispatch scanners",
      "Perimeter night-vision CCTV & loading-bay monitoring",
      "Custom fleet telemetry & cargo tracking web applications",
    ],
  },
  {
    id: "hospitality-dining",
    name: "Restaurants, Cafes & Hospitality",
    icon: "🍽️",
    summary: "Fast KOT/GST table billing, guest captive Wi-Fi & modern booking websites.",
    solutions: [
      "Instant restaurant/cafe billing templates with WhatsApp receipts",
      "Bandwidth-throttled guest Wi-Fi isolated from POS terminals",
      "High-converting websites with Google Maps & WhatsApp ordering",
    ],
  },
  {
    id: "education-trusts",
    name: "Colleges, Trusts & Institutions",
    icon: "🎓",
    summary: "Campus-wide fiber backbones, student portals & heritage/community websites.",
    solutions: [
      "Campus fiber optic links between buildings & managed switches",
      "Custom academic asset dashboards & event portals",
      "Content-filtered student internet via enterprise firewall policies",
    ],
  },
];

export const TESTIMONIALS_DATA = [
  {
    quote:
      "Nexus Creative redesigned our entire logistics dashboard and stabilized our Chennai office network with dual-WAN failover. Zero downtime since launch.",
    author: "Karthik Subramanian",
    role: "Operations Head, iCat Logistics",
    tag: "Web App + Network",
  },
  {
    quote:
      "Their structured Cat6A rack dressing, Fortinet firewall setup, and CCTV commissioning transformed our 3-floor office in record time.",
    author: "Meenakshi Sundaram",
    role: "IT Manager, Chennai Enterprise",
    tag: "IT Infrastructure",
  },
  {
    quote:
      "Our mobile portal and GST billing workflow are faster than ever. WhatsApp invoice sharing and PDF exports save our team hours every day.",
    author: "Prakash Rajagopal",
    role: "Managing Director, Retail Group",
    tag: "SaaS & Billing",
  },
];
