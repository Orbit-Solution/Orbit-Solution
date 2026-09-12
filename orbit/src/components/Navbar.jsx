import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services', hasDropdown: true },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    { name: 'Website Development', path: '/services#web' },
    { name: 'Custom Software', path: '/services#software' },
    { name: 'Mobile Apps', path: '/services#mobile' },
    { name: 'AI & Automation', path: '/services#ai-automation' },
    { name: 'SEO & Optimization', path: '/services#seo' },
    { name: 'Support & Maintenance', path: '/services#support' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-[#1F1F1F] bg-black/70 text-white shadow-[0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-xl">
      <div className="section-container">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)} aria-label="Orbit Solution Homepage">
            <img
              src="/Logos/3.png"
              alt="Orbit Solution Logo"
              width="56"
              height="56"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-[#1F1F1F] bg-[#0A0A0A]/80 p-1 md:flex">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setServicesOpen(true)}
                onMouseLeave={() => item.hasDropdown && setServicesOpen(false)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive(item.path)
                      ? 'bg-white text-black'
                      : 'text-[#A1A1AA] hover:bg-[#111111] hover:text-white'
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                  )}
                </Link>

                {item.hasDropdown && servicesOpen && (
                  <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
                    {services.map((service) => (
                      <Link
                        key={service.name}
                        to={service.path}
                        className="block rounded-xl px-4 py-3 text-sm text-[#A1A1AA] transition hover:bg-[#111111] hover:text-white"
                        onClick={() => setServicesOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link to="/contact" className="btn-glow rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">
              Get Started
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full border border-[#2A2A2A] p-2 text-white transition hover:border-[#7C3AED] md:hidden"
            aria-label="Toggle navigation menu"
            type="button"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="space-y-2 border-t border-[#1F1F1F] pb-5 pt-4 md:hidden">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`block rounded-2xl px-4 py-3 font-medium transition ${
                  isActive(item.path) ? 'bg-white text-black' : 'text-[#A1A1AA] hover:bg-[#111111] hover:text-white'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-3 block rounded-full bg-white px-5 py-3 text-center font-semibold text-black"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
