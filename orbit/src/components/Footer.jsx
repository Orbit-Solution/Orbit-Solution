import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Website Engineering', path: '/services#web' },
    { name: 'Custom ERP & POS', path: '/services#software' },
    { name: 'Mobile App Development', path: '/services#mobile' },
    { name: 'AI & WhatsApp Automation', path: '/services#ai-automation' },
    { name: 'SEO & Performance Growth', path: '/services#seo' },
    { name: '24/7 SLA & Maintenance', path: '/services#support' },
  ];

  const productsList = [
    { name: 'ORBITNext ERP', path: '/products/orbitnext' },
    { name: 'Orbit CRM', path: '/products/orbit-crm' },
    { name: 'Orbit WhatsApp Bot', path: '/products/orbit-whatsapp' },
    { name: 'Orbit HR Suite', path: '/products/orbit-hr' },
    { name: 'Orbit Insights', path: '/products/orbit-insights' },
  ];

  const company = [
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const legal = [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
  ];

  return (
    <footer className="border-t border-white/[0.06] bg-[#05070f]">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">

          {/* ── Brand & Contact ─────────────────────────── */}
          <div className="space-y-5 lg:col-span-2">
            <Link to="/" className="flex items-center gap-3" aria-label="Orbit Solution Homepage">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden">
                <img
                  src="/Logos/3.png"
                  alt="Orbit Solution Logo"
                  width="40"
                  height="40"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-heading text-xl font-bold text-white tracking-tight">
                Orbit<span className="text-zinc-500">Solution</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-zinc-500 max-w-sm">
              Australia's modern digital engineering studio building ultra-fast web platforms, bespoke operational
              systems, and automated AI workflows for ambitious companies across Sydney, Melbourne, Brisbane and nationwide.
            </p>

            <div className="space-y-2.5 text-sm text-zinc-500">
              <a
                href="https://www.google.com/maps/search/?api=1&query=175+Pitt+Street+Sydney+NSW+2000+Australia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-zinc-300"
              >
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-zinc-600" />
                <span>Level 14, 175 Pitt Street, Sydney NSW 2000, Australia</span>
              </a>
              <a
                href="tel:+61280009410"
                className="flex items-center gap-2.5 transition-colors hover:text-zinc-300"
              >
                <Phone className="h-4 w-4 flex-none text-zinc-600" />
                <span>+61 2 8000 9410</span>
              </a>
              <a
                href="mailto:info@orbitsolution.site"
                className="flex items-center gap-2.5 transition-colors hover:text-zinc-300"
              >
                <Mail className="h-4 w-4 flex-none text-zinc-600" />
                <span>info@orbitsolution.site</span>
              </a>
            </div>
          </div>

          {/* ── Services ────────────────────────────────── */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.name}>
                  <Link
                    to={s.path}
                    className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Products ────────────────────────────────── */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productsList.map((p) => (
                <li key={p.name}>
                  <Link
                    to={p.path}
                    className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Company ─────────────────────────────────── */}
          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Company
            </h4>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c.name}>
                  <Link
                    to={c.path}
                    className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom copyright ──────────────────────────── */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.06] pt-8 text-xs text-zinc-600 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Orbit Solution. Engineered for Australian businesses.</p>
          <div className="flex gap-5">
            {legal.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="transition-colors hover:text-zinc-400"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
