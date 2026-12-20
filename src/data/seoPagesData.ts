export interface SeoLandingConfig {
  slug: string;
  pageName: string;
  targetKeyword: string;
  division: "Digital Solutions" | "Network Infrastructure" | "Software Products";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  highlights: string[];
  deliverables: string[];
  areasServed: string[];
  faq: { q: string; a: string }[];
  ctaProductLink?: string;
}

export const SEO_LANDING_PAGES: SeoLandingConfig[] = [
  {
    slug: "web-development-company-chennai",
    pageName: "Web Development",
    targetKeyword: "Web Development Company Chennai",
    division: "Digital Solutions",
    metaTitle: "Web Development Company Chennai | Custom React & 3D Websites — Nexus Creative",
    metaDescription:
      "Looking for a trusted Web Development Company in Chennai? Nexus Creative builds sub-second React, Next.js, E-Commerce, and interactive 3D WebGL websites. Call +91 70102 31792.",
    h1: "Web Development Company in Chennai",
    subtitle:
      "Nexus Creative engineers sub-0.8s responsive websites, React & TypeScript web applications, E-Commerce storefronts, and interactive 3D WebGL experiences for growing businesses in Chennai.",
    highlights: [
      "95+ Core Web Vitals & mobile-first responsive UI",
      "SEO-structured semantic HTML, Schema.org & clean URLs",
      "Razorpay, Stripe, WhatsApp & CRM lead integrations",
    ],
    deliverables: [
      "Custom Corporate & Business Websites (7–14 day launch)",
      "Interactive 3D WebGL & Three.js Product Hubs",
      "E-Commerce Storefronts (WooCommerce, Shopify & Custom React)",
      "Web Application Dashboards & Client Portals",
      "Technical SEO, SSL, Vercel/Cloudflare Deployment & Support",
    ],
    areasServed: ["Chennai", "Ambattur", "Guindy", "OMR / IT Corridor", "Anna Nagar", "Porur", "Tamil Nadu"],
    faq: [
      {
        q: "Why choose Nexus Creative as your Web Development Company in Chennai?",
        a: "We combine clean React 19 / TypeScript engineering with built-in technical SEO, WhatsApp lead routing, and local Chennai support at +91 70102 31792.",
      },
      {
        q: "What is the cost of building a business website in Chennai?",
        a: "Business websites start at ₹14,999, while custom web applications and 3D WebGL hubs start at ₹34,999 depending on scope.",
      },
    ],
  },
  {
    slug: "software-development-company-chennai",
    pageName: "Software Development",
    targetKeyword: "Software Development Company Chennai",
    division: "Digital Solutions",
    metaTitle: "Software Development Company Chennai | Custom SaaS, CRM & ERP — Nexus Creative",
    metaDescription:
      "Top Software Development Company in Chennai building custom SaaS platforms, CRM workflows, inventory systems, and business automation tools. Call +91 70102 31792.",
    h1: "Software Development Company in Chennai",
    subtitle:
      "We build tailored business software, SaaS billing platforms, custom CRM dashboards, and API-integrated web applications engineered for reliability and scale.",
    highlights: [
      "Custom SaaS, CRM, ERP & workflow automation",
      "Role-based access, PDF/CSV reporting & REST/GraphQL APIs",
      "Dedicated Chennai engineering & long-term AMC maintenance",
    ],
    deliverables: [
      "Custom SaaS Web Applications & Multi-Tenant Portals",
      "Inventory, Billing & Order Management Systems",
      "Logistics, Fleet & Dispatch Telemetry Dashboards",
      "Payment Gateway, WhatsApp API & Automated Email Workflows",
      "Cloud Hosting, Automated Backups & Performance Monitoring",
    ],
    areasServed: ["Chennai", "Guindy", "T. Nagar", "Porur", "Sriperumbudur", "Coimbatore", "Pan-India"],
    faq: [
      {
        q: "What types of software does Nexus Creative develop in Chennai?",
        a: "We build custom web-based SaaS platforms, GST billing & POS suites, CRM portals, logistics dashboards, and automated booking systems.",
      },
      {
        q: "Do you provide source code ownership and ongoing support?",
        a: "Yes. We provide clean, documented TypeScript/React codebases with optional quarterly/annual maintenance contracts.",
      },
    ],
  },
  {
    slug: "network-installation-chennai",
    pageName: "Network Solutions",
    targetKeyword: "Network Installation Chennai",
    division: "Network Infrastructure",
    metaTitle: "Network Installation Chennai | Office LAN, Wi-Fi, Routers & Cabling — Nexus Creative",
    metaDescription:
      "Professional Network Installation in Chennai: Enterprise routers, managed L2/L3 switches, Cat6A/Fiber cabling, office Wi-Fi 6 & server racks. Book site survey: +91 70102 31792.",
    h1: "Enterprise Network Installation in Chennai",
    subtitle:
      "Complete office and warehouse network installation across Chennai — covering Cisco & MikroTik routers, managed switches, Cat6A/fiber cabling, Wi-Fi 6 access points, and clean 42U server racks.",
    highlights: [
      "Dual-WAN ISP failover for 99.99% office uptime",
      "802.1Q VLAN segmentation (Staff, Guest, VoIP, CCTV)",
      "Clean, labeled patch panels & Fluke-ready Cat6A/Fiber",
    ],
    deliverables: [
      "On-Site Technical Network Survey & Coverage Mapping",
      "Router Commissioning (Cisco, MikroTik, Ubiquiti, DrayTek)",
      "Managed PoE+ Switch Deployment & Rack Dressing",
      "Cat6A Copper & Single/Multi-Mode Fiber Optic Cabling",
      "Site-to-Site IPsec VPNs & 24/7 IT AMC Support",
    ],
    areasServed: ["Chennai", "Noombal", "Ambattur Industrial Estate", "Guindy", "OMR", "Oragadam", "Sriperumbudur"],
    faq: [
      {
        q: "Do you conduct an on-site survey for Network Installation in Chennai?",
        a: "Yes. Our engineers visit your Chennai office or warehouse to measure cable runs, rack placement, and Wi-Fi coverage before issuing an itemized BoQ.",
      },
      {
        q: "Can you fix slow or messy existing office networks?",
        a: "Yes. We audit existing cabling, reorganize unlabelled racks, segment broadcast traffic with VLANs, and configure dual-ISP failover.",
      },
    ],
  },
  {
    slug: "firewall-installation-chennai",
    pageName: "Firewall Services",
    targetKeyword: "Firewall Installation Chennai",
    division: "Network Infrastructure",
    metaTitle: "Firewall Installation Chennai | Fortinet, Sophos & pfSense Security — Nexus Creative",
    metaDescription:
      "Certified Firewall Installation in Chennai for Fortinet FortiGate, Sophos XGS & pfSense. Ransomware defense, IPS, SSL VPN & dual-WAN routing. Call +91 70102 31792.",
    h1: "Next-Gen Firewall Installation in Chennai",
    subtitle:
      "Protect your business against ransomware, unauthorized access, and data leaks with professionally configured Fortinet FortiGate, Sophos XGS, and pfSense firewalls.",
    highlights: [
      "Intrusion Prevention (IPS) & Deep Packet Inspection",
      "Encrypted SSL / IPsec VPN for remote & branch staff",
      "Application control, web filtering & dual-WAN failover",
    ],
    deliverables: [
      "Firewall Hardware Sizing, Supply & Rack Installation",
      "Zero-Trust VLAN & Port Hardening Policy Setup",
      "Secure Remote Worker SSL VPN Configuration",
      "Multi-Branch Site-to-Site Encrypted Tunnels",
      "Firmware Patching & Proactive Security Monitoring",
    ],
    areasServed: ["Chennai", "Guindy", "Teynampet", "Nungambakkam", "OMR", "Ambattur", "Tamil Nadu"],
    faq: [
      {
        q: "Which firewall brands do you install and support in Chennai?",
        a: "We install, license, and maintain Fortinet FortiGate, Sophos XGS, and custom pfSense appliances tailored to your user count and throughput.",
      },
      {
        q: "Can you configure secure work-from-home VPN access?",
        a: "Yes. We set up encrypted SSL and IPsec VPNs with per-user credentials so remote staff can safely access office servers and Tally/ERP systems.",
      },
    ],
  },
  {
    slug: "cctv-installation-chennai",
    pageName: "CCTV Solutions",
    targetKeyword: "CCTV Installation Chennai",
    division: "Network Infrastructure",
    metaTitle: "CCTV Installation Chennai | 4K IP Cameras, NVR & Remote Monitoring — Nexus Creative",
    metaDescription:
      "Trusted CCTV Installation in Chennai for offices, warehouses, shops & apartments. 4K PoE IP cameras, night vision, NVR storage & mobile viewing. Call +91 70102 31792.",
    h1: "Commercial & Residential CCTV Installation in Chennai",
    subtitle:
      "Zero-blind-spot surveillance systems with HD/4K PoE IP cameras, color night vision, RAID-ready NVR storage, and secure smartphone viewing.",
    highlights: [
      "Isolated CCTV VLAN for cyber-secure camera feeds",
      "Infrared & full-color night vision optics",
      "30 to 90-day NVR retention sizing & mobile alerts",
    ],
    deliverables: [
      "On-Site Blind-Spot Mapping & Camera Angle Planning",
      "Hikvision, Dahua, CP Plus & Uniview IP Camera Setup",
      "PoE+ Switch & Centralized NVR Commissioning",
      "Encrypted Smartphone & Desktop Live Viewing App",
      "Ongoing Maintenance, HDD Health Checks & AMC",
    ],
    areasServed: ["Chennai", "Porur", "Poonamallee", "Maduravoyal", "Ambattur", "Anna Nagar", "Velachery"],
    faq: [
      {
        q: "How quickly can CCTV installation be completed in Chennai?",
        a: "Standard 4 to 16-camera office or shop installations are completed within 1 to 2 working days after site survey.",
      },
      {
        q: "Can I watch my CCTV cameras from my mobile phone anywhere?",
        a: "Yes. We configure encrypted P2P/DDNS mobile viewing with motion alerts and instant playback access.",
      },
    ],
  },
  {
    slug: "gst-billing-software-india",
    pageName: "Billing Software",
    targetKeyword: "GST Billing Software India",
    division: "Software Products",
    metaTitle: "GST Billing Software India | 60+ Sector POS, Thermal & A4 PDF — Nexus Creative",
    metaDescription:
      "Fast GST Billing Software in India for 60+ business categories. Generate CGST/SGST/IGST invoices, 58mm/80mm thermal receipts, A4 PDFs & WhatsApp bills. Try live free.",
    h1: "GST Billing Software for Businesses Across India",
    subtitle:
      "All-in-one browser & POS GST billing software supporting 60+ Indian business categories — featuring instant CGST/SGST/IGST calculation, 58mm/80mm thermal printing, A4 PDF export, and WhatsApp bill sharing.",
    highlights: [
      "60+ industry templates (Retail, Pharmacy, Dining, Services)",
      "58mm / 80mm thermal POS receipts & branded A4 PDFs",
      "HSN/SAC codes, barcode stock & instant WhatsApp sharing",
    ],
    deliverables: [
      "Pre-Configured Sector Catalogs & Tax Slabs",
      "Automated Invoice Numbering & Customer Ledger",
      "Multi-Rate GST Breakdown (0%, 5%, 12%, 18%, 28%)",
      "One-Click Print & Downloadable PDF Invoices",
      "Custom Branding & White-Label Deployment Options",
    ],
    areasServed: ["India", "Chennai", "Tamil Nadu", "Bengaluru", "Hyderabad", "Mumbai", "Delhi"],
    faq: [
      {
        q: "Does your GST Billing Software support thermal receipt printers?",
        a: "Yes! It supports both 58mm and 80mm thermal POS receipts as well as full A4 PDF GST tax invoices.",
      },
      {
        q: "Can I test the GST Billing Software before buying?",
        a: "Yes. You can launch and test our interactive GST Billing Hub directly in your browser with zero login required.",
      },
    ],
    ctaProductLink: "/software-products",
  },
  {
    slug: "seo-company-chennai",
    pageName: "Digital Marketing",
    targetKeyword: "SEO Company Chennai",
    division: "Digital Solutions",
    metaTitle: "SEO Company Chennai | Local SEO, Google Ranking & Performance Ads — Nexus Creative",
    metaDescription:
      "Results-driven SEO Company in Chennai. Technical SEO audits, Google Business Profile ranking, Schema markup, and ROI-focused Google & Meta Ads. Call +91 70102 31792.",
    h1: "SEO Company & Digital Marketing Agency in Chennai",
    subtitle:
      "Rank higher on Google Search and Google Maps across Chennai with technical SEO, structured Schema.org data, high-intent landing pages, and conversion-tracked Google & Meta Ads.",
    highlights: [
      "Google Search Console, Sitemap & Core Web Vitals tuning",
      "Google Business Profile (Map Pack) local Chennai SEO",
      "ROI-tracked Google Search & Meta lead generation",
    ],
    deliverables: [
      "Technical SEO Audit, Canonical & Indexing Optimization",
      "Local Chennai Keyword Strategy & Landing Pages",
      "Schema.org JSON-LD (LocalBusiness, FAQ, Service)",
      "Google Ads & Meta Advantage+ Lead Funnels",
      "GA4 Conversion Tracking & Monthly Ranking Reports",
    ],
    areasServed: ["Chennai", "Tamil Nadu", "South India", "Pan-India", "Global"],
    faq: [
      {
        q: "How long does SEO take to show results in Chennai?",
        a: "Technical indexing and Google Business Profile improvements often show traction within 2–4 weeks, while competitive organic keywords typically scale over 3–6 months.",
      },
      {
        q: "Do you combine SEO with Google Ads for immediate leads?",
        a: "Yes. We frequently pair high-intent Google Search Ads for immediate inquiries with long-term organic SEO.",
      },
    ],
  },
];
