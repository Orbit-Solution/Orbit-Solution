import { Check, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SquishyPricing from '../components/SquishyPricing';

const Pricing = () => {
  const [currency, setCurrency] = useState('LKR');
  const addOns = [
    { name: 'E-commerce & Checkout Engine', prices: { LKR: 'LKR 250,000', AUD: 'A$1,250' }, description: 'Product catalog, payment cart, inventory sync, and discount engine' },
    { name: 'Payment Gateway Integration', prices: { LKR: 'LKR 110,000', AUD: 'A$550' }, description: 'Stripe, eWay, CommBank, Afterpay & Apple Pay integration' },
    { name: 'Custom AI Assistant & Copilot', prices: { LKR: 'From LKR 240,000', AUD: 'From A$1,200' }, description: 'Trained on your business docs, intake criteria, and CRM routing' },
    { name: 'Custom ERP / Operational Workflow', prices: { LKR: 'From LKR 440,000', AUD: 'From A$2,200' }, description: 'Inventory sync, staff rostering, or booking engines' },
    { name: 'SEO & Performance Audit', prices: { LKR: 'LKR 130,000', AUD: 'A$650' }, description: 'Google Maps optimization, technical speed tuning, and local search setup' },
    { name: 'Production SLA & Maintenance', prices: { LKR: 'LKR 50,000/mo', AUD: 'A$250/mo' }, description: 'Edge hosting, automated daily backups, and 99.8% uptime monitoring' },
  ];

  const comparisonRows = [
    { feature: 'Target Audience', starter: 'Solo / Boutique SMBs', business: 'Growing Mid-Market', enterprise: 'Established Enterprises' },
    { feature: 'Core Focus', starter: 'Single High-Friction Bottleneck', business: 'Multi-Step AI & System Sync', enterprise: 'Full Architecture Overhaul' },
    { feature: 'Delivery Sprint Timeline', starter: '3–5 Business Days', business: '10–14 Business Days', enterprise: '3–4 Weeks Custom' },
    { feature: 'Automated Pipelines', starter: '1 Core End-to-End Flow', business: 'Up to 4 Multi-Step Flows', enterprise: 'Unlimited Custom Workflows' },
    { feature: 'Custom Knowledge AI Agent', starter: false, business: 'Custom Trained LLM Agent', enterprise: 'Full RAG / Multi-Agent VPC' },
    { feature: 'Tool & API Integrations', starter: 'Up to 3 Connectors', business: 'CRM, ERP, WhatsApp & DB Sync', enterprise: 'Unlimited APIs & Internal UI' },
    { feature: 'Milestone Terms', starter: '50% Start / 50% Launch', business: '50% Start / 50% Launch', enterprise: 'Structured Sprint Milestones' },
    { feature: 'Code & IP Ownership', starter: '100% Transfer', business: '100% Transfer', enterprise: '100% Transfer' },
    { feature: 'Post-Launch SLA Support', starter: '14 Days Included', business: '30 Days Priority SLA', enterprise: '60 Days Dedicated Engineering' },
    { feature: 'Australian GST Invoicing', starter: true, business: true, enterprise: true },
  ];

  const faqs = [
    {
      question: 'Are all prices charged on a fixed project basis?',
      answer:
        'Yes! We do not lock you into recurring monthly subscriptions. Every automation pipeline or custom software build has a transparent, fixed project price and defined timeline with zero surprise charges.',
    },
    {
      question: 'What are the project milestone payment terms?',
      answer:
        'Standard projects operate on a 50/50 milestone structure: 50% deposit to initiate technical architecture and engineering sprints, and the remaining 50% only upon verified deployment, testing, and handover.',
    },
    {
      question: 'Can I view prices in LKR or AUD?',
      answer:
        'Yes. Prices are shown in LKR by default, and you can use the currency toggle to view the equivalent AUD price.',
    },
    {
      question: 'What Australian payment methods do you accept?',
      answer:
        'We accept direct Australian bank transfers (EFT / PayID), major credit cards via Stripe AUD, and structured milestone payment terms.',
    },
    {
      question: 'Where is our data and automation infrastructure hosted?',
      answer:
        'By default, we deploy applications and webhooks on low-latency Australian edge networks (Cloudflare Sydney/Melbourne nodes) and AWS Asia Pacific (Sydney, ap-southeast-2) to ensure sub-50ms response times for Australian users and compliance with the Australian Privacy Principles (APPs).',
    },
    {
      question: 'Do we own the workflows and code after delivery?',
      answer:
        'Yes, 100%. Upon final project milestone payment, you receive complete intellectual property and repository ownership. No vendor lock-in, proprietary licensing, or recurring host hostage fees.',
    },
  ];

  const renderValue = (value) => {
    if (typeof value !== 'boolean') return value;
    return value ? <Check className="mx-auto h-4 w-4 text-emerald-400" /> : <X className="mx-auto h-4 w-4 text-zinc-600" />;
  };

  const pricingSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.orbitsolution.site/" },
        { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://www.orbitsolution.site/pricing" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Orbit Solution Project-Based Automation Plans",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Starter Automation Sprint",
          "price": "298000",
          "priceCurrency": "LKR",
          "description": "Fixed-scope automation sprint for Australian SMBs to eliminate repetitive bottlenecks in 3-5 days."
        },
        {
          "@type": "Offer",
          "name": "Business AI System Project",
          "price": "770000",
          "priceCurrency": "LKR",
          "description": "Comprehensive multi-agent pipeline and bi-directional CRM/database automation for growing companies in 10-14 days."
        },
        {
          "@type": "Offer",
          "name": "Enterprise Architecture Overhaul",
          "price": "1700000",
          "priceCurrency": "LKR",
          "description": "Complete custom software and autonomous automation infrastructure for scaling enterprises in 3-4 weeks."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Project-Based AI Automation & Software Pricing | Orbit Solution Australia"
        description="Transparent, fixed-scope automation and digital engineering plans. Prices are shown in LKR by default, with AUD available via a currency toggle."
        canonical="https://www.orbitsolution.site/pricing"
        schema={pricingSchema}
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Fixed-Scope Project Pricing
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Transparent Investment in Project-Based Engineering
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            No recurring subscription traps or surprise monthly retainers. Every AI automation pipeline and bespoke software sprint is scoped with deterministic milestones and guaranteed outcomes.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-xs text-zinc-300">
            <Zap className="h-4 w-4 text-emerald-400" />
            <span>Australian Business Standard: Fixed milestone terms (50% upfront / 50% on verified launch). ABN tax invoices with full GST compliance.</span>
          </div>
        </div>
      </section>

      {/* Interactive Squishy Pricing Cards */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <SquishyPricing currency={currency} onCurrencyChange={setCurrency} />

          <div className="mt-14 text-center">
            <p className="text-sm text-zinc-400 mb-3">Require custom bespoke architecture, multi-warehouse ERP, or dedicated engineering sprints?</p>
            <Link to="/contact" className="btn-outline">
              Request a Tailored Australian Project Scope &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Add-on Modules */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Modular Add-ons</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Extend Your System Capabilities</h2>
            <p className="mt-4 text-base text-[#c4c4c4]">Add targeted components to any automation build at fixed, transparent Australian Dollar project rates.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((addon) => (
              <div key={addon.name} className="dark-card p-5">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-white text-sm">{addon.name}</h3>
                  <span className="text-xs font-mono font-bold text-emerald-400">{addon.prices[currency]}</span>
                </div>
                <p className="mt-2 text-xs text-zinc-400">{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Detailed Matrix</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Compare Project Tiers</h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0a0d16]">
            <table className="w-full min-w-[600px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                  {[
                    'Deliverable / Feature',
                    `Starter Automation (${currency === 'LKR' ? 'LKR 298,000' : 'A$1,490'})`,
                    `Business AI System (${currency === 'LKR' ? 'LKR 770,000' : 'A$3,850'})`,
                    `Enterprise Overhaul (${currency === 'LKR' ? 'LKR 1,700,000+' : 'A$8,500+'})`,
                  ].map((heading) => (
                    <th key={heading} className="px-5 py-4 text-left font-semibold text-white last:text-center [&:nth-child(n+2)]:text-center">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/[0.01]">
                    <td className="px-5 py-3.5 font-medium text-white">{row.feature}</td>
                    <td className="px-5 py-3.5 text-center text-zinc-400">{renderValue(row.starter)}</td>
                    <td className="bg-white/[0.02] px-5 py-3.5 text-center text-zinc-300 font-semibold">{renderValue(row.business)}</td>
                    <td className="px-5 py-3.5 text-center text-zinc-400">{renderValue(row.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Pricing FAQs</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group dark-card p-5 cursor-pointer">
                <summary className="flex list-none items-center justify-between font-semibold text-white text-sm">
                  <span>{faq.question}</span>
                  <span className="text-zinc-400 transition group-open:rotate-180 text-xs">▼</span>
                </summary>
                <p className="mt-3 text-xs leading-relaxed text-[#c4c4c4] border-t border-white/[0.06] pt-3">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#090d16]">
        <div className="section-container text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Start Your Project</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Ready to Automate Your Business Operations?</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Book a complimentary 30-minute scoping call with our Perth engineering team to map out your project deliverables and fixed quotation.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              Get Your Fixed Project Quote
            </Link>
            <a href="tel:+61402588926" className="btn-secondary w-full sm:w-auto">
              Call +61 402 588 926
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
