import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Lock, Eye, FileText } from 'lucide-react';
import SEO from '../components/SEO';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Privacy Policy | Orbit Solution Sri Lanka"
        description="Read the Privacy Policy of Orbit Solution. Learn how we collect, protect, and handle data for our website and digital services."
        canonical="https://www.orbitsolution.site/privacy"
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Privacy Policy",
          "url": "https://www.orbitsolution.site/privacy",
          "description": "Privacy policy and data protection practices of Orbit Solution.",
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
            Legal &amp; Transparency
          </span>
          <h1 className="mx-auto mt-6 text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            Privacy Policy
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
              <ShieldCheck className="h-6 w-6 text-[#9B5CF6]" />
              1. Information We Collect
            </h2>
            <p className="leading-7">
              Orbit Solution respects your privacy. When you use our website or contact us for digital services, we may collect personal information that you voluntarily provide, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Contact details: Name, email address, phone number, company name.</li>
              <li>Project details: Inquiries, budget requirements, technical specifications.</li>
              <li>Technical usage data: Browser type, device details, and anonymous analytics to improve user experience.</li>
            </ul>
          </div>

          <div className="dark-card space-y-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Lock className="h-6 w-6 text-[#9B5CF6]" />
              2. How We Use Your Information
            </h2>
            <p className="leading-7">
              We use the collected information strictly for legitimate business purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Providing customized quotes, consulting, and software development services.</li>
              <li>Delivering customer support, project updates, and maintenance.</li>
              <li>Ensuring security, preventing fraud, and optimizing website speed and performance.</li>
            </ul>
          </div>

          <div className="dark-card space-y-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Eye className="h-6 w-6 text-[#9B5CF6]" />
              3. Data Protection &amp; Confidentiality
            </h2>
            <p className="leading-7">
              We implement industry-standard encryption, SSL protocols, and access controls to safeguard your data. We never sell, rent, or trade your personal information to third-party marketers.
            </p>
          </div>

          <div className="dark-card space-y-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <FileText className="h-6 w-6 text-[#9B5CF6]" />
              4. Contact Us
            </h2>
            <p className="leading-7">
              If you have any questions regarding our Privacy Policy or wish to request data deletion, please contact us at:
            </p>
            <p className="text-white font-medium">
              Email: <a href="mailto:info@orbitsolution.site" className="text-[#9B5CF6] hover:underline">info@orbitsolution.site</a><br />
              Phone: +94 76 772 6096<br />
              Address: Angulana Station Road, Laxapathiya, Sri Lanka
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

export default Privacy;
