import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Lock, Eye, FileText } from 'lucide-react';
import SEO from '../components/SEO';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Privacy Policy | Orbit Solution Australia"
        description="Read the Privacy Policy of Orbit Solution. How we handle and protect data in compliance with the Australian Privacy Principles (APPs) and Privacy Act 1988."
        canonical="https://www.orbitsolution.site/privacy"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Privacy Policy",
          "url": "https://www.orbitsolution.site/privacy",
          "description": "Privacy policy and Australian data protection practices of Orbit Solution.",
          "publisher": {
            "@type": "Organization",
            "name": "Orbit Solution"
          }
        }}
      />

      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center max-w-4xl">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Legal &amp; Transparency
          </span>
          <h1 className="mx-auto mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-4 text-xs font-mono text-zinc-400">
            Effective Date: October 2026
          </p>
        </div>
      </section>

      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container max-w-3xl space-y-8 text-xs leading-relaxed text-[#c4c4c4]">
          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              1. Information We Collect
            </h2>
            <p>
              Orbit Solution respects your operational privacy. When you browse our site, request technical audits, or engage our engineering services, we collect information that you explicitly submit:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Contact identification: Name, professional email address, phone number, company name.</li>
              <li>Project scope data: Architecture details, budget brackets, deliverables.</li>
              <li>Technical analytics: Anonymized browser identifiers, network performance metrics to monitor website health.</li>
            </ul>
          </div>

          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Lock className="h-5 w-5 text-emerald-400" />
              2. How We Use Collected Data
            </h2>
            <p>We process your data strictly to execute agreed professional engagements:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
              <li>Preparing accurate technical architecture proposals and quotation scopes.</li>
              <li>Delivering software updates, SLA maintenance, and 24/7 emergency support.</li>
              <li>Securing endpoints, mitigating abuse, and guaranteeing network uptime.</li>
            </ul>
          </div>

          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Eye className="h-5 w-5 text-emerald-400" />
              3. Data Protection &amp; AI Confidentiality
            </h2>
            <p>
              We implement industry-grade encryption, HTTPS protocols, and tokenized authorization. Furthermore, proprietary company knowledge submitted for private AI or RAG systems is never routed into public foundation model training sets.
            </p>
          </div>

          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <FileText className="h-5 w-5 text-emerald-400" />
              4. Contact &amp; Inquiries
            </h2>
            <p>
              For data access requests or questions concerning this privacy document, please direct inquiries to:
            </p>
            <div className="mt-3 text-zinc-300 space-y-1">
              <div>Email: <a href="mailto:info@orbitsolution.site" className="text-white underline">info@orbitsolution.site</a></div>
              <div>Phone: +61 2 8000 9410</div>
              <div>Level 14, 175 Pitt Street, Sydney NSW 2000, Australia</div>
              <div className="text-[11px] text-zinc-500 pt-1">Compliant with the Privacy Act 1988 (Cth) &amp; APPs</div>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link to="/" className="btn-secondary">
              Return to Homepage &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
