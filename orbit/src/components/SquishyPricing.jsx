import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CURRENCIES = ['LKR', 'AUD'];

const BACKGROUNDS = [
  <Motion.circle key="circle" cx="160" cy="240" r="130" fill="rgba(0, 0, 0, 0.2)" variants={{ hover: { scale: 1.2, y: -24 } }} />,
  <Motion.rect key="rect" x="32" y="92" width="256" height="256" rx="30" fill="rgba(0, 0, 0, 0.2)" variants={{ hover: { rotate: 45, scale: 1.25 } }} />,
  <Motion.path key="path" d="M160 52 286 178 160 304 34 178 160 52Z" fill="rgba(0, 0, 0, 0.2)" variants={{ hover: { rotate: 30, scale: 1.2 } }} />,
];

const formatPrice = (price, currency) => `${currency === 'LKR' ? 'LKR ' : 'A$'}${price}`;

const CurrencyToggle = ({ currency, onCurrencyChange }) => (
  <div
    className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1 text-xs font-semibold"
    role="group"
    aria-label="Choose pricing currency"
  >
    {CURRENCIES.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={currency === option}
        onClick={() => onCurrencyChange(option)}
        className={`rounded-full px-3 py-1.5 transition-colors ${
          currency === option
            ? 'bg-white text-[#090d16] shadow-sm'
            : 'text-zinc-400 hover:text-white'
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);

const PricingCard = ({ label, price, currency, timeline, description, features, cta, background, backgroundIndex, href }) => (
  <Motion.div
    whileHover="hover"
    transition={{ duration: 0.8, ease: 'backInOut' }}
    variants={{ hover: { scale: 1.03 } }}
    className={`relative min-h-[480px] w-80 shrink-0 overflow-hidden rounded-2xl p-7 ${background} shadow-xl transition-all hover:shadow-2xl flex flex-col justify-between`}
  >
    <Motion.svg
      width="320"
      height="480"
      viewBox="0 0 320 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      transition={{ duration: 0.8, ease: 'backInOut' }}
      className="pointer-events-none absolute inset-0 z-0"
    >
      {BACKGROUNDS[backgroundIndex]}
    </Motion.svg>

    <div className="relative z-10 text-white">
      <div className="flex items-center justify-between">
        <span className="block w-fit rounded-full border border-white/25 bg-white/20 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
          {label}
        </span>
        <span className="text-[11px] font-mono font-semibold tracking-wider text-white/80">
          {currency} / ex. GST
        </span>
      </div>

      <Motion.div
        initial={{ scale: 0.95 }}
        variants={{ hover: { scale: 1.02 } }}
        transition={{ duration: 0.8, ease: 'backInOut' }}
        className="my-4 block origin-top-left"
      >
        <div className="font-mono text-4xl font-black leading-none tracking-tight sm:text-5xl">
          {formatPrice(price, currency)}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded border border-white/20 bg-white/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white/95">
            Per Project
          </span>
          <span className="text-[11px] font-mono text-white/85">• {timeline}</span>
        </div>
      </Motion.div>

      <p className="text-xs font-medium leading-relaxed text-white/90 sm:text-sm">{description}</p>

      <div className="mt-5 space-y-2 border-t border-white/20 pt-4">
        <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">Included Deliverables:</div>
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-2 text-xs text-white/95">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
            <span className="truncate">{feature}</span>
          </div>
        ))}
      </div>
    </div>

    <Link
      to={href}
      className="relative z-10 mt-6 block w-full rounded-xl border-2 border-white bg-white py-3 text-center text-xs font-black uppercase text-neutral-900 shadow-md transition-all duration-200 hover:border-white/80 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50 sm:text-sm"
    >
      {cta}
    </Link>
  </Motion.div>
);

const PLANS = [
  {
    label: 'Starter Automation',
    price: { LKR: '298,000', AUD: '1,490' },
    timeline: '3–5 Days Sprint',
    description: 'Designed for businesses seeking to automate a single high-friction manual bottleneck and eliminate repetitive admin.',
    features: ['1 Core End-to-End Workflow', 'Up to 3 Tool Integrations (CRM / Email / Sheets)', 'Automated Error Alerts & Webhooks', '14 Days Post-Launch Support SLA'],
    cta: 'Start Project Sprint', background: 'bg-indigo-600', href: '/contact?plan=starter-automation',
  },
  {
    label: 'Business AI System',
    price: { LKR: '770,000', AUD: '3,850' },
    timeline: '10–14 Days Delivery',
    description: 'For ambitious businesses deploying multi-agent workflows, custom internal knowledge retrieval, and autonomous database syncing.',
    features: ['Up to 4 Multi-Step AI Pipelines', 'Custom Knowledge-Base AI Agent', 'CRM, ERP & WhatsApp Bi-Directional Sync', '30 Days Priority Technical Support'],
    cta: 'Deploy AI System', background: 'bg-purple-600', href: '/contact?plan=business-ai',
  },
  {
    label: 'Enterprise Overhaul',
    price: { LKR: '1,700,000+', AUD: '8,500+' },
    timeline: '3–4 Weeks Custom',
    description: 'For established operators replacing legacy workflows with bespoke architecture, custom APIs, and autonomous internal tooling.',
    features: ['Full Operational Automation Audit', 'Custom LLM / RAG Pipeline & Internal UI', 'Unlimited API Connectors & Sydney VPC', '60 Days Dedicated Engineering SLA'],
    cta: 'Scope Architecture', background: 'bg-pink-600', href: '/contact?plan=enterprise-architecture',
  },
];

export const SquishyPricing = ({ currency: selectedCurrency, onCurrencyChange }) => {
  const [internalCurrency, setInternalCurrency] = useState('LKR');
  const currency = selectedCurrency ?? internalCurrency;
  const changeCurrency = onCurrencyChange ?? setInternalCurrency;

  return (
    <div className="w-full">
      <div className="mb-8 flex justify-center">
        <CurrencyToggle currency={currency} onCurrencyChange={changeCurrency} />
      </div>
      <div className="mx-auto flex w-fit flex-wrap justify-center gap-6">
        {PLANS.map((plan, backgroundIndex) => (
          <PricingCard
            key={plan.label}
            {...plan}
            price={plan.price[currency]}
            currency={currency}
            backgroundIndex={backgroundIndex}
          />
        ))}
      </div>
      <p className="mt-10 text-center text-xs font-mono text-zinc-400">
        Prices shown in {currency === 'LKR' ? 'Sri Lankan Rupees (LKR)' : 'Australian Dollars (AUD)'} ex. GST. Structured milestone terms (50% deposit / 50% on verified launch). 100% IP ownership transferred.
      </p>
    </div>
  );
};

export default SquishyPricing;
