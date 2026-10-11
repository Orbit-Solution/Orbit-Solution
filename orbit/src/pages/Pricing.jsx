import { Check, X, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import SquishyPricing from '../components/SquishyPricing';

const Pricing = () => {
  const addOns = [
    { name: 'E-commerce & Checkout System', price: 'A$750', description: 'Product catalog, shopping cart, and coupon discounting' },
    { name: 'Australian Payment Gateways', price: 'A$450', description: 'Stripe AUD, eWay, CommBank, Afterpay & Apple Pay' },
    { name: 'Custom AI Assistant & Copilot', price: 'From A$850', description: 'Trained on your business docs, intake criteria, and CRM' },
    { name: 'Custom ERP / Operational Workflow', price: 'From A$1,500', description: 'Inventory sync, staff rostering, or booking engines' },
    { name: 'Australian SEO & Local Search', price: 'A$450/mo', description: 'Monthly Google Maps, keyword rankings, and technical audits' },
    { name: '24/7 Priority SLA & Maintenance', price: 'A$250/mo', description: 'Sydney edge hosting, automated backups, and 99.8% uptime' },
  ];

  const comparisonRows = [
    { feature: 'Target Audience', individual: 'Solo / Boutique', company: 'Mid-sized Growth', enterprise: 'Large Enterprise' },
    { feature: 'Core Focus', individual: 'Funnels & Landing Sites', company: 'Full Web & Automation', enterprise: 'Bespoke Software & ERP' },
    { feature: 'Responsive Mobile UI', individual: true, company: true, enterprise: true },
    { feature: 'Lead Capture & CRM Routing', individual: 'Basic Form', company: 'Automated 2-Way', enterprise: 'Custom Multi-Channel' },
    { feature: 'AI Workflow Integration', individual: false, company: true, enterprise: true },
    { feature: 'E-commerce & Australian Payments', individual: false, company: 'Optional Add-on', enterprise: true },
    { feature: 'Custom Portal / Cloud Software', individual: false, company: false, enterprise: true },
    { feature: 'Data Residency', individual: 'Global Edge', company: 'Sydney AWS / Edge', enterprise: 'Sydney Dedicated VPC' },
    { feature: 'Support SLA Coverage', individual: 'Standard Email', company: 'Priority Slack & Email', enterprise: 'Dedicated 24/7 Phone & Slack' },
    { feature: 'Australian GST Invoicing', individual: true, company: true, enterprise: true },
  ];

  const faqs = [
    {
      question: 'Are all prices in Australian Dollars (AUD)?',
      answer:
        'Yes. All prices are listed in AUD (ex. GST). Tax invoices with complete Australian Business Number (ABN) details and GST breakdown are provided for all clients across Australia.',
    },
    {
      question: 'What Australian payment methods do you accept?',
      answer:
        'We accept direct Australian bank transfers (EFT / PayID), major credit cards via Stripe AUD, and structured milestone payment terms.',
    },
    {
      question: 'Where is our data and website hosted?',
      answer:
        'By default, we deploy applications on low-latency Australian edge networks (Cloudflare Sydney/Melbourne nodes) and AWS Asia Pacific (Sydney, ap-southeast-2) to ensure sub-50ms response times for Australian users and compliance with the Australian Privacy Principles (APPs).',
    },
    {
      question: 'What are your support hours for Australian businesses?',
      answer:
        'Our core engineering support operates Monday to Friday, 9:00 AM to 6:00 PM AEST / AEDT, with 24/7 automated monitoring for critical production uptime.',
    },
    {
      question: 'Do you offer fixed milestone pricing for bespoke projects?',
      answer:
        'Yes! For one-off builds or complex software projects, we provide deterministic fixed-quote scopes: typically 50% upfront to initiate architecture and 50% upon verified milestone deployment.',
    },
    {
      question: 'Can we upgrade or cancel without penalties?',
      answer:
        'Absolutely. We believe in transparent partnership with zero lock-in contracts. You retain 100% full intellectual property and Git repository ownership from day one.',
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
      "name": "Orbit Solution Digital Engineering Plans",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Individual Plan",
          "price": "299",
          "priceCurrency": "AUD",
          "description": "For Australian sole operators and boutique businesses fixing underperforming funnels."
        },
        {
          "@type": "Offer",
          "name": "Company Plan",
          "price": "999",
          "priceCurrency": "AUD",
          "description": "For mid-sized Australian companies looking to automate intake and boost conversions by 30%."
        },
        {
          "@type": "Offer",
          "name": "Enterprise Plan",
          "price": "4999",
          "priceCurrency": "AUD",
          "description": "For large Australian enterprises outsourcing digital engineering, custom software, and AI agents."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Web Engineering & AI Automation Pricing Australia | Orbit Solution"
        description="Transparent, fixed-scope digital engineering and AI automation plans for Australian businesses. Billed in AUD with zero lock-in contracts and 100% code ownership."
        canonical="https://www.orbitsolution.site/pricing"
        schema={pricingSchema}
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Australian B2B Pricing
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Transparent Investment in High-Impact Engineering
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Predictable plans tailored for Australian SMBs, growing mid-market operators, and scaling enterprises. No hidden fees or unexpected renewal surges.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-xs text-zinc-300">
            <Zap className="h-4 w-4 text-emerald-400" />
            <span>Australian Business Standard: All plans billed in AUD. ABN tax invoices with full GST compliance.</span>
          </div>
        </div>
      </section>

      {/* Interactive Squishy Pricing Cards */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <SquishyPricing />

          <div className="mt-14 text-center">
            <p className="text-sm text-zinc-400 mb-3">Require custom bespoke architecture, multi-warehouse ERP, or dedicated team sprints?</p>
            <Link to="/contact" className="btn-outline">
              Request a Tailored Australian Quote &rarr;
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
            <p className="mt-4 text-base text-[#c4c4c4]">Add targeted components to any plan at fixed, transparent Australian Dollar rates.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {addOns.map((addon) => (
              <div key={addon.name} className="dark-card p-5">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-white text-sm">{addon.name}</h3>
                  <span className="text-xs font-mono font-bold text-emerald-400">{addon.price}</span>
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
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Compare Plan Capabilities</h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0a0d16]">
            <table className="w-full min-w-[600px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                  {['Feature', 'Individual ($299/mo)', 'Company ($999/mo)', 'Enterprise ($4,999/mo)'].map((heading) => (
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
                    <td className="px-5 py-3.5 text-center text-zinc-400">{renderValue(row.individual)}</td>
                    <td className="bg-white/[0.02] px-5 py-3.5 text-center text-zinc-300 font-semibold">{renderValue(row.company)}</td>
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
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Ready to Transform Your Digital Operations?</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Book a complimentary strategy consultation with an Australian digital engineering specialist today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              Get an Australian Project Quote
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
