import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BGComponent1 = () => (
  <motion.svg
    width="320"
    height="480"
    viewBox="0 0 320 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.5 } }}
    transition={{ duration: 1, ease: 'backInOut' }}
    className="absolute inset-0 z-0 pointer-events-none"
  >
    <motion.circle
      variants={{ hover: { scaleY: 0.5, y: -25 } }}
      transition={{ duration: 1, ease: 'backInOut', delay: 0.2 }}
      cx="160.5"
      cy="130"
      r="101.5"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
    />
    <motion.ellipse
      variants={{ hover: { scaleY: 2.25, y: -25 } }}
      transition={{ duration: 1, ease: 'backInOut', delay: 0.2 }}
      cx="160.5"
      cy="320"
      rx="101.5"
      ry="43.5"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
    />
  </motion.svg>
);

const BGComponent2 = () => (
  <motion.svg
    width="320"
    height="480"
    viewBox="0 0 320 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.05 } }}
    transition={{ duration: 1, ease: 'backInOut' }}
    className="absolute inset-0 z-0 pointer-events-none"
  >
    <motion.rect
      x="14"
      width="153"
      height="153"
      rx="15"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
      variants={{ hover: { y: 260, rotate: '90deg', scaleX: 2 } }}
      style={{ y: 20 }}
      transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }}
    />
    <motion.rect
      x="155"
      width="153"
      height="153"
      rx="15"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
      variants={{ hover: { y: 20, rotate: '90deg', scaleX: 2 } }}
      style={{ y: 260 }}
      transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }}
    />
  </motion.svg>
);

const BGComponent3 = () => (
  <motion.svg
    width="320"
    height="480"
    viewBox="0 0 320 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    variants={{ hover: { scale: 1.25 } }}
    transition={{ duration: 1, ease: 'backInOut' }}
    className="absolute inset-0 z-0 pointer-events-none"
  >
    <motion.path
      variants={{ hover: { y: -50 } }}
      transition={{ delay: 0.3, duration: 1, ease: 'backInOut' }}
      d="M148.893 157.531C154.751 151.673 164.249 151.673 170.107 157.531L267.393 254.818C273.251 260.676 273.251 270.173 267.393 276.031L218.75 324.674C186.027 357.397 132.973 357.397 100.25 324.674L51.6068 276.031C45.7489 270.173 45.7489 260.676 51.6068 254.818L148.893 157.531Z"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
    />
    <motion.path
      variants={{ hover: { y: -50 } }}
      transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }}
      d="M148.893 99.069C154.751 93.2111 164.249 93.2111 170.107 99.069L267.393 196.356C273.251 202.213 273.251 211.711 267.393 217.569L218.75 266.212C186.027 298.935 132.973 298.935 100.25 266.212L51.6068 217.569C45.7489 211.711 45.7489 202.213 51.6068 196.356L148.893 99.069Z"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
    />
    <motion.path
      variants={{ hover: { y: -50 } }}
      transition={{ delay: 0.1, duration: 1, ease: 'backInOut' }}
      d="M148.893 40.6066C154.751 34.7487 164.249 34.7487 170.107 40.6066L267.393 137.893C273.251 143.751 273.251 153.249 267.393 159.106L218.75 207.75C186.027 240.473 132.973 240.473 100.25 207.75L51.6068 159.106C45.7489 153.249 45.7489 143.751 51.6068 137.893L148.893 40.6066Z"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
    />
  </motion.svg>
);

const PricingCard = ({
  label,
  price,
  timeline,
  description,
  features = [],
  cta,
  background,
  BGComponent,
  href = '/contact',
}) => {
  return (
    <motion.div
      whileHover="hover"
      transition={{ duration: 1, ease: 'backInOut' }}
      variants={{ hover: { scale: 1.03 } }}
      className={`relative min-h-[480px] w-80 shrink-0 overflow-hidden rounded-2xl p-7 ${background} shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between`}
    >
      <div className="relative z-10 text-white">
        <div className="flex items-center justify-between">
          <span className="block w-fit rounded-full bg-white/20 backdrop-blur-sm px-3 py-0.5 text-xs font-semibold text-white border border-white/25 uppercase tracking-wider">
            {label}
          </span>
          <span className="text-[11px] font-mono text-white/80 font-semibold tracking-wider">
            AUD / ex. GST
          </span>
        </div>

        <motion.div
          initial={{ scale: 0.95 }}
          variants={{ hover: { scale: 1.02 } }}
          transition={{ duration: 0.8, ease: 'backInOut' }}
          className="my-4 block origin-top-left"
        >
          <div className="font-mono text-4xl sm:text-5xl font-black leading-none tracking-tight">
            ${price}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-wider font-bold text-white/95 bg-white/20 px-2 py-0.5 rounded border border-white/20">
              Per Project
            </span>
            {timeline && (
              <span className="text-[11px] font-mono text-white/85">
                • {timeline}
              </span>
            )}
          </div>
        </motion.div>

        <p className="text-xs sm:text-sm leading-relaxed text-white/90 font-medium">
          {description}
        </p>

        {features && features.length > 0 && (
          <div className="mt-5 space-y-2 border-t border-white/20 pt-4">
            <div className="text-[10px] uppercase font-bold tracking-wider text-white/80">
              Included Deliverables:
            </div>
            {features.map((feat, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-white/95">
                <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-20 mt-6">
        <Link
          to={href}
          className="block w-full rounded-xl border-2 border-white bg-white py-3 text-center font-mono font-black uppercase text-neutral-900 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/80 focus:outline-none focus:ring-2 focus:ring-white/50 text-xs sm:text-sm shadow-md"
        >
          {cta}
        </Link>
      </div>

      <BGComponent />
    </motion.div>
  );
};

export const SquishyPricing = () => {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-fit flex-wrap justify-center gap-6">
        <PricingCard
          label="Starter Automation"
          price="1,490"
          timeline="3–5 Days Sprint"
          description="Designed for Australian SMBs seeking to automate a single high-friction manual bottleneck and eliminate repetitive admin."
          features={[
            '1 Core End-to-End Workflow',
            'Up to 3 Tool Integrations (CRM / Email / Sheets)',
            'Automated Error Alerts & Webhooks',
            '14 Days Post-Launch Support SLA',
          ]}
          cta="Start Project Sprint"
          background="bg-indigo-600"
          BGComponent={BGComponent1}
          href="/contact?plan=starter-automation"
        />
        <PricingCard
          label="Business AI System"
          price="3,850"
          timeline="10–14 Days Delivery"
          description="For ambitious businesses deploying multi-agent workflows, custom internal knowledge retrieval, and autonomous database syncing."
          features={[
            'Up to 4 Multi-Step AI Pipelines',
            'Custom Knowledge-Base AI Agent',
            'CRM, ERP & WhatsApp Bi-Directional Sync',
            '30 Days Priority Technical Support',
          ]}
          cta="Deploy AI System"
          background="bg-purple-600"
          BGComponent={BGComponent2}
          href="/contact?plan=business-ai"
        />
        <PricingCard
          label="Enterprise Overhaul"
          price="8,500+"
          timeline="3–4 Weeks Custom"
          description="For established operators replacing legacy workflows with bespoke architecture, custom APIs, and autonomous internal tooling."
          features={[
            'Full Operational Automation Audit',
            'Custom LLM / RAG Pipeline & Internal UI',
            'Unlimited API Connectors & Sydney VPC',
            '60 Days Dedicated Engineering SLA',
          ]}
          cta="Scope Architecture"
          background="bg-pink-600"
          BGComponent={BGComponent3}
          href="/contact?plan=enterprise-architecture"
        />
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-zinc-400 font-mono">
          All projects billed in Australian Dollars (AUD) ex. GST. Structured milestone terms (50% deposit / 50% on verified launch). 100% IP ownership transferred.
        </p>
      </div>
    </div>
  );
};

export default SquishyPricing;
