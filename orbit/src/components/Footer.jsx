import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, ShieldCheck, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Website Development', path: '/services#web' },
    { name: 'Custom Software', path: '/services#software' },
    { name: 'Mobile Apps', path: '/services#mobile' },
    { name: 'Digital Marketing', path: '/services#marketing' },
    { name: 'SEO Services', path: '/services#seo' },
  ];

  const company = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const resources = [
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Support', path: '/contact' },
    { name: 'Free Quote', path: '/contact' },
  ];

  const socialLinks = [
    { icon: Facebook, url: '#', label: 'Facebook' },
    { icon: Instagram, url: '#', label: 'Instagram' },
    { icon: Linkedin, url: '#', label: 'LinkedIn' },
    { icon: Twitter, url: '#', label: 'Twitter' },
  ];

  const certifications = ['SOC2', 'GDPR', 'SSL', '24/7'];

  return (
    <footer className="border-t border-[#1F1F1F] bg-black text-[#A1A1AA]">
      <div className="section-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src="/Logos/5.png" alt="Orbit Solution" className="h-11 w-11 rounded-xl border border-[#2A2A2A] object-contain" />
              <div>
                <h3 className="text-xl font-bold text-white">Orbit Solution</h3>
                <p className="text-xs uppercase tracking-[0.08em] text-[#52525B]">Digital Excellence</p>
              </div>
            </div>
            <p className="text-sm leading-7">
              Empowering businesses with innovative digital solutions. We transform ideas into reality with cutting-edge technology.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#0A0A0A] transition hover:border-[#7C3AED] hover:text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.2)]"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.08em] text-white">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a href={service.path} className="text-sm transition hover:text-white">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.08em] text-white">Company</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-sm transition hover:text-white">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-[0.08em] text-white">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-none text-[#9B5CF6]" />
                <span>Colombo, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-none text-[#9B5CF6]" />
                <a href="tel:+94767726096" className="transition hover:text-white">
                  +94 76 772 6096
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-none text-[#9B5CF6]" />
                <a href="mailto:info@orbitsolution.lk" className="transition hover:text-white">
                  info@orbitsolution.lk
                </a>
              </li>
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {certifications.map((certification) => (
                <span key={certification} className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2A2A2A] bg-[#0A0A0A] px-3 py-2 text-xs font-semibold text-zinc-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#9B5CF6]" />
                  {certification}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-[#1F1F1F] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-[#52525B]">© {currentYear} Orbit Solution. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            {resources.map((item) => (
              <Link key={item.name} to={item.path} className="text-sm text-[#52525B] transition hover:text-white">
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
