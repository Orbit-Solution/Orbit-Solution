import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, Scale } from 'lucide-react';
import SEO from '../components/SEO';

const Terms = () => {
  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Terms of Service | Orbit Solution Australia"
        description="Review the Terms of Service for Orbit Solution Australia. Governed under Australian Consumer Law, project engagement, and delivery commitments."
        canonical="https://www.orbitsolution.site/terms"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Terms of Service",
          "url": "https://www.orbitsolution.site/terms",
          "description": "Terms of service and client agreements for Orbit Solution digital services in Australia.",
          "publisher": {
            "@type": "Organization",
            "name": "Orbit Solution"
          }
        }}
      />

      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center max-w-4xl">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Legal Agreements
          </span>
          <h1 className="mx-auto mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Terms of Service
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
              <Scale className="h-5 w-5 text-emerald-400" />
              1. Engagement &amp; Scope of Work
            </h2>
            <p>
              Orbit Solution provides custom software engineering, website development, workflow automation, and technical consultancy services. Specific project deliverables, milestone schedules, and investment tiers are formalized via individual project proposals and service level agreements.
            </p>
          </div>

          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              2. Intellectual Property &amp; Code Ownership
            </h2>
            <p>
              Upon complete financial settlement of all milestone invoices, full commercial intellectual property and ownership rights of custom software modules, frontend codebases, and brand assets transfer directly to the client.
            </p>
          </div>

          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <FileText className="h-5 w-5 text-emerald-400" />
              3. SLA Warranty &amp; Launch Support
            </h2>
            <p>
              All production deployments include an active warranty stabilization period (30 days to 6 months depending on selected tier). During this window, critical defect resolutions and performance checks are addressed without additional billing.
            </p>
          </div>

          <div className="dark-card space-y-3 p-6 md:p-8">
            <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Scale className="h-5 w-5 text-emerald-400" />
              5. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms of Service are governed by and construed in accordance with the laws of New South Wales, Australia. Clients are entitled to all statutory guarantees provided under the Australian Consumer Law (ACL).
            </p>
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

export default Terms;
