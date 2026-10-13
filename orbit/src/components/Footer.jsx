import { useNavigate } from 'react-router-dom';
import BeamWordmarkFooter from './ui/beam-wordmark-footer';

const Footer = () => {
  const navigate = useNavigate();

  const handleLinkClick = (label, href) => {
    if (href && href.startsWith('/')) {
      navigate(href);
    }
  };

  const columns = [
    {
      title: "Services",
      links: [
        { label: "Website Engineering", href: "/services" },
        { label: "Custom ERP & Software", href: "/services" },
        { label: "Mobile App Development", href: "/services" },
        { label: "AI & Workflow Automation", href: "/services" },
        { label: "SEO & Growth", href: "/services" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "ORBITNext ERP", href: "/products/orbitnext" },
        { label: "Orbit CRM", href: "/products/orbit-crm" },
        { label: "Orbit WhatsApp Bot", href: "/products/orbit-whatsapp" },
        { label: "Orbit HR Suite", href: "/products/orbit-hr" },
        { label: "Orbit Insights", href: "/products/orbit-insights" },
      ],
    },
    {
      title: "Company & Legal",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Pricing", href: "/pricing" },
        { label: "Contact Us", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  ];

  const credits = [
    { lead: "Operations: ", label: "Perth, Western Australia", href: "/contact" },
    { lead: "Phone: ", label: "+61 402 588 926", href: "tel:+61402588926" },
    { lead: "Sri Lanka: ", label: "69/10 St. Mary's Road, Mount Lavinia", href: "/contact" },
    { lead: "Sri Lanka Phone: ", label: "+94 72 985 5168", href: "tel:+94729855168" },
    { lead: "Email: ", label: "info@orbitsolution.site", href: "mailto:info@orbitsolution.site" },
  ];

  const socials = [
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { label: "X", href: "https://x.com", icon: "x" },
    { label: "GitHub", href: "https://github.com", icon: "github" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  ];

  return (
    <BeamWordmarkFooter
      brand="Orbit Solution"
      wordmark="ORBIT SOLUTION"
      company="Orbit Solution Pty Ltd"
      year={new Date().getFullYear()}
      columns={columns}
      credits={credits}
      socials={socials}
      accent="#3b82f6"
      background="#05070f"
      wordTop="#2563eb"
      wordFoot="#060914"
      onLinkClick={handleLinkClick}
    />
  );
};

export default Footer;
