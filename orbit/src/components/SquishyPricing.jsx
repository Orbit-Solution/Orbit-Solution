import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BGComponent1 = () => (
  <motion.svg
    width="320"
    height="384"
    viewBox="0 0 320 384"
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
      cy="114.5"
      r="101.5"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
    />
    <motion.ellipse
      variants={{ hover: { scaleY: 2.25, y: -25 } }}
      transition={{ duration: 1, ease: 'backInOut', delay: 0.2 }}
      cx="160.5"
      cy="265.5"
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
    height="384"
    viewBox="0 0 320 384"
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
      variants={{ hover: { y: 219, rotate: '90deg', scaleX: 2 } }}
      style={{ y: 12 }}
      transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }}
    />
    <motion.rect
      x="155"
      width="153"
      height="153"
      rx="15"
      fill="rgba(0, 0, 0, 0.2)"
      className="fill-black/20"
      variants={{ hover: { y: 12, rotate: '90deg', scaleX: 2 } }}
      style={{ y: 219 }}
      transition={{ delay: 0.2, duration: 1, ease: 'backInOut' }}
    />
  </motion.svg>
);

const BGComponent3 = () => (
  <motion.svg
    width="320"
    height="384"
    viewBox="0 0 320 384"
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
  monthlyPrice,
  description,
  cta,
  background,
  BGComponent,
  href = '/contact',
}) => {
  return (
    <motion.div
      whileHover="hover"
      transition={{ duration: 1, ease: 'backInOut' }}
      variants={{ hover: { scale: 1.05 } }}
      className={`relative h-96 w-80 shrink-0 overflow-hidden rounded-2xl p-8 ${background} shadow-xl hover:shadow-2xl transition-shadow flex flex-col justify-between`}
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

        <motion.span
          initial={{ scale: 0.85 }}
          variants={{ hover: { scale: 1 } }}
          transition={{ duration: 1, ease: 'backInOut' }}
          className="my-3 block origin-top-left font-mono text-5xl sm:text-6xl font-black leading-[1.1] tracking-tight"
        >
          ${monthlyPrice}/<br />
          <span className="text-3xl sm:text-4xl font-extrabold text-white/90">Month</span>
        </motion.span>

        <p className="text-sm leading-relaxed text-white/90 font-medium">
          {description}
        </p>
      </div>

      <Link
        to={href}
        className="relative z-20 block w-full rounded-xl border-2 border-white bg-white py-2.5 text-center font-mono font-black uppercase text-neutral-900 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/80 focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        {cta}
      </Link>

      <BGComponent />
    </motion.div>
  );
};

export const SquishyPricing = () => {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-fit flex-wrap justify-center gap-6">
        <PricingCard
          label="Individual"
          monthlyPrice="299"
          description="For Australian sole traders and boutique operators looking to understand why their funnels aren't converting and capture qualified local leads."
          cta="Sign Up"
          background="bg-indigo-600"
          BGComponent={BGComponent1}
          href="/contact?plan=individual"
        />
        <PricingCard
          label="Company"
          monthlyPrice="999"
          description="For mid-sized Australian companies serious about automating manual bottlenecks, CRM routing, and boosting revenue by 30%."
          cta="Sign Up"
          background="bg-purple-600"
          BGComponent={BGComponent2}
          href="/contact?plan=company"
        />
        <PricingCard
          label="Enterprise"
          monthlyPrice="4,999"
          description="For large Australian enterprises looking to outsource full-stack software, custom ERPs, conversion optimization, and AI agents."
          cta="Book a Call"
          background="bg-pink-600"
          BGComponent={BGComponent3}
          href="/contact?plan=enterprise"
        />
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-zinc-400 font-mono">
          All plans billed in Australian Dollars (AUD). Tax invoices issued with Australian GST compliance. Zero lock-in contracts.
        </p>
      </div>
    </div>
  );
};

export default SquishyPricing;
