import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, Scale } from 'lucide-react';
import SEO from '../components/SEO';

const Terms = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Terms of Service | Orbit Solution Sri Lanka"
        description="Review the Terms of Service for Orbit Solution. Understand our project engagement, development terms, and delivery commitments."
        canonical="https://www.orbitsolution.site/terms"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Terms of Service",
          "url": "https://www.orbitsolution.site/terms",
          "description": "Terms of service and client agreements for Orbit Solution digital services.",
          "publisher": {
            "@type": "Organization",
            "name": "Orbit Solution"
          }
        }}
      />

      <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">
            Legal Agreements
          </span>
          <h1 className="mx-auto mt-6 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            Terms of Service
          </h1>
          <p className="mx-auto mt-4 text-sm text-[#A1A1AA]">
            Last updated: September 12, 2026
          </p>
        </div>
      </section>

      <section className="border-t border-[#1F1F1F] bg-[#050505] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-12 text-[#A1A1AA]">
          <div className="dark-card space-y-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Scale className="h-6 w-6 text-[#9B5CF6]" />
              1. Services &amp; Scope of Work
            </h2>
            <p className="leading-7">
              Orbit Solution delivers professional web development, custom software engineering, mobile applications, and digital marketing services. Specific deliverables, project milestones, timelines, and costs are detailed in individual client agreements or project proposals.
            </p>
          </div>

          <div className="dark-card space-y-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <CheckCircle2 className="h-6 w-6 text-[#9B5CF6]" />
              2. Intellectual Property &amp; Ownership
            </h2>
            <p className="leading-7">
              Upon final settlement of all agreed project payments, the client receives full commercial ownership and licensing of the final website, codebase, and custom assets developed for the project, excluding any underlying open-source libraries or third-party software licenses.
            </p>
          </div>

          <div className="dark-card space-y-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <FileText className="h-6 w-6 text-[#9B5CF6]" />
              3. Support, Warranty &amp; Revisions
            </h2>
            <p className="leading-7">
              All website and software development packages include our standard warranty support period (30 days to 6 months depending on the tier) for bug fixes and launch stability. Additional custom features or scope expansions beyond the signed agreement are quoted separately.
            </p>
          </div>

          <div className="text-center pt-8">
            <Link to="/" className="btn-glow inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black">
              Return to Homepage <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
