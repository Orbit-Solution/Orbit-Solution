import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Globe,
  Cpu,
  Smartphone,
  Search,
  ShieldCheck,
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Pricing', path: '/pricing' },
  ];

  const serviceCategories = [
    {
      name: 'Web Engineering',
      desc: 'High-speed websites & portals',
      path: '/services#web',
      icon: Globe,
    },
    {
      name: 'AI & Automation',
      desc: 'Smart WhatsApp & workflow bots',
      path: '/services#ai-automation',
      icon: Cpu,
    },
    {
      name: 'Custom Software',
      desc: 'ERP, POS & bespoke platforms',
      path: '/services#software',
      icon: Smartphone,
    },
    {
      name: 'SEO & Growth',
      desc: 'Google search & conversion setup',
      path: '/services#seo',
      icon: Search,
    },
    {
      name: 'Support & Security',
      desc: '99.9% uptime & 24/7 coverage',
      path: '/services#support',
      icon: ShieldCheck,
    },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50">
      <nav
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-white/[0.06] bg-[#05070f]/90 backdrop-blur-md'
            : 'border-transparent bg-[#05070f]'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-[72px] items-center justify-between">

            {/* ── Logo ──────────────────────────────────────── */}
            <Link
              to="/"
              className="flex items-center gap-3"
              onClick={() => setIsOpen(false)}
              aria-label="Orbit Solution Homepage"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden">
                <img
                  src="/Logos/3.png"
                  alt="Orbit Solution Logo"
                  width="36"
                  height="36"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-heading text-lg font-bold text-white tracking-tight">
                Orbit <span className="text-zinc-500">Solution</span>
              </span>
            </Link>

            {/* ── Desktop Navigation ────────────────────────── */}
            <div className="hidden items-center gap-0.5 md:flex">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setServicesOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setServicesOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                      isActive(item.path)
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {item.name}
                    {item.hasDropdown && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </Link>

                  {/* Services dropdown */}
                  {item.hasDropdown && servicesOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 animate-fade-in">
                      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0d1017] p-2 shadow-2xl">
                        <div className="space-y-0.5">
                          {serviceCategories.map((service) => (
                            <Link
                              key={service.name}
                              to={service.path}
                              className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors duration-150 hover:bg-white/[0.04]"
                              onClick={() => setServicesOpen(false)}
                            >
                              <div className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-500 transition-colors group-hover:text-white">
                                <service.icon className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="text-sm font-medium text-zinc-300 group-hover:text-white">
                                  {service.name}
                                </span>
                                <p className="text-xs text-zinc-600 mt-0.5">
                                  {service.desc}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-1 border-t border-white/[0.06] pt-2">
                          <Link
                            to="/services"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-center justify-between px-2.5 py-2 text-xs font-medium text-zinc-500 hover:text-white rounded-lg transition-colors"
                          >
                            <span>Browse all services</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ── Right side CTA ─────────────────────────────── */}
            <div className="hidden items-center gap-4 sm:flex">
              <a
                href="tel:+61402588926"
                className="hidden lg:block text-xs text-zinc-600 hover:text-zinc-300 transition-colors"
              >
                +61 402 588 926
              </a>
              <Link to="/contact" className="btn-primary px-5 py-2 text-sm">
                Contact Us
              </Link>
            </div>

            {/* ── Mobile toggle ──────────────────────────────── */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 hover:text-white transition-colors md:hidden"
              aria-label="Toggle navigation menu"
              type="button"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* ── Mobile menu ─────────────────────────────────── */}
          {isOpen && (
            <div className="border-t border-white/[0.06] pb-6 pt-4 md:hidden animate-slide-down">
              <div className="space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? 'text-white bg-white/[0.04]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="mt-5 space-y-2 pt-4 border-t border-white/[0.06]">
                <Link
                  to="/contact"
                  className="btn-primary w-full justify-center text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  Contact Us
                </Link>
                <a
                  href="tel:+61402588926"
                  className="btn-secondary w-full justify-center text-xs"
                >
                  Call +61 402 588 926
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
