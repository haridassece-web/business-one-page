import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Section } from "../components/ui/Section";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { SIX_SERVICE_PAGES } from "../data/siteConfig";
import { buildWhatsAppEnquiryUrl } from "../utils/enquiries";

export default function ServiceDetailPage({ defaultSlug }: { defaultSlug?: string } = {}) {
  const { slug } = useParams<{ slug: string }>();
  const resolvedSlug = defaultSlug || slug;
  const service = SIX_SERVICE_PAGES.find((s) => s.slug === resolvedSlug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const otherServices = SIX_SERVICE_PAGES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <Section surface="navy">
        <div className="mb-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/35 text-xs font-mono-code uppercase text-cyan-300">
                {service.division}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-bold text-emerald-300">
                {service.heroMetric}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {service.title}
            </h1>

            <p className="text-lg text-cyan-100/90 leading-relaxed">{service.tagline}</p>
            <p className="text-slate-300 leading-relaxed">{service.description}</p>

            {/* Deliverables */}
            <Card variant="elevated" padding="md">
              <h2 className="font-display text-xl font-bold text-white mb-4">
                Key Deliverables &amp; Scope
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Use Cases */}
            <Card variant="default" padding="md">
              <h2 className="font-display text-xl font-bold text-white mb-4">
                Ideal Use Cases
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {service.useCases.map((uc) => (
                  <li key={uc}>• {uc}</li>
                ))}
              </ul>
            </Card>

            {/* FAQs */}
            {service.faq.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-display text-xl font-bold text-white">
                  Frequently Asked Questions
                </h2>
                {service.faq.map((f) => (
                  <Card key={f.q} variant="default" padding="sm">
                    <h3 className="text-sm font-bold text-white mb-1">{f.q}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{f.a}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar CTA & Tech Stack */}
          <div className="lg:col-span-4 space-y-6">
            <Card variant="highlight" padding="md" className="space-y-4">
              <h3 className="font-display text-xl font-bold text-white">
                Request {service.shortTitle} Quote
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get a tailored proposal, timeline, and hardware/software breakdown from our Chennai
                engineering team.
              </p>
              <Link
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm"
              >
                <span>Request Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Button
                href={buildWhatsAppEnquiryUrl(service.title)}
                target="_blank"
                rel="noreferrer"
                variant="whatsapp"
                size="md"
                className="w-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Specialist</span>
              </Button>
            </Card>

            <Card variant="default" padding="md">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Supported Stack &amp; Hardware
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-400/25 text-xs font-mono-code text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>

            <Card variant="default" padding="md">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Other Services
              </h3>
              <ul className="space-y-2">
                {otherServices.map((os) => (
                  <li key={os.slug}>
                    <Link
                      to={`/services/${os.slug}`}
                      className="text-xs text-slate-300 hover:text-cyan-300 flex items-center justify-between py-1"
                    >
                      <span>{os.shortTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
