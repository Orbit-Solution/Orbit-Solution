import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  ArrowRight,
  CheckCircle,
  Code,
  Globe,
  Layers,
  Shield,
  Smartphone,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';

const Services = () => {
  const mainServices = [
    {
      id: 'web',
      icon: Globe,
      title: 'Website Development',
      description: 'Create a powerful online presence with our professional website development services.',
      tagline: 'Your Digital Storefront',
      features: [
        'Business Websites - Professional sites that showcase your brand',
        'Corporate Websites - Enterprise-level solutions with advanced features',
        'Landing Pages - High-converting pages for campaigns',
        'Website Redesign - Modernize your existing website',
        'E-commerce Stores - Fully functional online shops',
        'Portfolio Websites - Showcase your work beautifully',
      ],
      benefits: [
        'Responsive Design (Mobile, Tablet, Desktop)',
        'Fast Loading Speed',
        'SEO-Friendly Structure',
        'Easy Content Management',
        'Secure & Reliable',
        '30 Days Free Support',
      ],
    },
    {
      id: 'software',
      icon: Code,
      title: 'Custom Software & Web Applications',
      description: 'Tailored software solutions designed specifically for your business needs.',
      tagline: 'Automate & Scale Your Business',
      features: [
        'Inventory Management Systems - Track stock in real-time',
        'Booking & Reservation Systems - Automated scheduling',
        'CRM Systems - Manage customer relationships effectively',
        'Admin Dashboards - Powerful business analytics',
        'Point of Sale (POS) Systems - Streamline transactions',
        'Document Management Systems - Organize and access files easily',
      ],
      benefits: [
        'Custom Built for Your Workflow',
        'Cloud-Based Access Anywhere',
        'User-Friendly Interface',
        'Data Security & Backup',
        'Scalable Architecture',
        'Training & Documentation Included',
      ],
    },
    {
      id: 'mobile',
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Reach your customers anywhere with native and cross-platform mobile applications IOS / Android.',
      tagline: 'Your Business in Every Pocket',
      features: [
        'Android App Development - Native Android applications',
        'iOS App Development - Native iPhone & iPad apps',
        'Cross-Platform Apps - One codebase for both platforms',
        'App Redesign & Updates - Modernize existing apps',
        'App Store Optimization - Increase visibility',
        'App Maintenance - Ongoing support and updates',
      ],
      benefits: [
        'Native & Hybrid Options',
        'Beautiful UI/UX Design',
        'Push Notifications',
        'Offline Functionality',
        'App Store Submission Support',
        'Analytics Integration',
      ],
    },
    {
      id: 'ai-automation',
      icon: TrendingUp,
      title: 'AI & Automation',
      description: 'Leverage the power of artificial intelligence and automation to streamline your business processes.',
      tagline: 'Intelligent Solutions for Modern Businesses',
      features: [
        'RAG Based Chatbots - Intelligent customer support',
        'Business Process Automation - Streamline repetitive tasks',
        'HR Automation - Automate recruitment and employee management',
        'ERP + AI - Intelligent resource planning',
        'AI-Powered Analytics - Data-driven insights for better decisions',
        'Custom AI Solutions - Tailored AI applications for your unique needs',
      ],
      benefits: [
        'Targeted AI Solutions',
        'Measurable Results & ROI',
        'Monthly Performance Reports',
        'Strategy Consultation',
        'Ongoing Optimization',
        'Dedicated Support Team',
      ],
    },
    {
      id: 'seo',
      icon: Target,
      title: 'SEO & Optimization',
      description: 'Improve your online visibility and rank higher on search engines.',
      tagline: 'Get Found on Google',
      features: [
        'Local SEO - Dominate local search results',
        'Website Speed Optimization - Lightning-fast loading times',
        'Search Engine Ranking - Climb to the top of Google',
        'Technical SEO Audit - Identify and fix issues',
        'Keyword Research - Target the right search terms',
        'Content Optimization - SEO-friendly content',
      ],
      benefits: [
        'Higher Google Rankings',
        'Increased Organic Traffic',
        'Better User Experience',
        'Improved Conversion Rates',
        'Detailed Analytics Reports',
        'Ongoing Monitoring & Updates',
      ],
    },
    {
      id: 'support',
      icon: Shield,
      title: 'Maintenance & Support',
      description: 'Keep your digital assets secure, updated, and running at peak performance.',
      tagline: 'Peace of Mind, Always',
      features: [
        'Monthly Website Maintenance - Regular updates and backups',
        'Security Monitoring - Protection against threats',
        'Bug Fixes & Updates - Quick problem resolution',
        'Hosting Support - Reliable server management',
        'Domain Management - Renewal and DNS configuration',
        'Performance Monitoring - Uptime and speed tracking',
      ],
      benefits: [
        '24/7 Emergency Support',
        'Regular Backups',
        'Security Updates',
        'Priority Response Time',
        'Monthly Reports',
        'Flexible Plans',
      ],
    },
  ];

  const processSteps = [
    { step: '01', title: 'Consultation', description: 'Discuss your needs and goals' },
    { step: '02', title: 'Planning', description: 'Create a detailed project roadmap' },
    { step: '03', title: 'Development', description: 'Build your solution with expertise' },
    { step: '04', title: 'Launch & Support', description: 'Go live and provide ongoing support' },
  ];

  const servicesSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.orbitsolution.site/" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.orbitsolution.site/services" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Website Development Sri Lanka",
      "serviceType": "Web Development",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Professional responsive website design, business websites, and e-commerce stores."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Custom Software & Web Applications",
      "serviceType": "Software Engineering",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Custom inventory systems, CRM, scheduling, and tailored cloud applications."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "AI & Business Automation",
      "serviceType": "AI Automation",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "RAG chatbots, WhatsApp automation, and business workflow optimization."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Mobile App Development Sri Lanka",
      "serviceType": "Mobile App Development",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Cross-platform Android and iOS mobile app development for Sri Lankan businesses."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "SEO Services Sri Lanka",
      "serviceType": "Search Engine Optimization",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Technical SEO, local SEO, speed optimization, and content strategy for Sri Lankan businesses."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Website Maintenance Sri Lanka",
      "serviceType": "Website Maintenance",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Security updates, backups, hosting support, and performance monitoring for business websites."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Web Development, AI Automation & SEO Services Sri Lanka"
        description="Explore web development, custom software, AI automation, mobile apps, SEO, and website support from Orbit Solution in Sri Lanka."
        canonical="https://www.orbitsolution.site/services"
        schema={servicesSchema}
      />
      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="relative mx-auto max-w-[1200px] text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Services
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            Digital Services for Sri Lankan Businesses
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#A1A1AA]">
            From websites to mobile apps, marketing to maintenance - we provide everything your business needs to succeed in the digital world.
          </p>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] space-y-16">
          {mainServices.map((service, index) => {
            const isEven = index % 2 === 0;

            return (
              <article key={service.id} id={service.id} className="scroll-mt-28">
                <div className={`grid items-center gap-8 lg:grid-cols-2 ${isEven ? '' : 'lg:[&>*:first-child]:order-2'}`}>
                  <div className="dark-card">
                    <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">
                      {service.tagline}
                    </span>
                    <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">{service.title}</h2>
                    <p className="mt-4 text-lg leading-8 text-[#A1A1AA]">{service.description}</p>

                    <div className="mt-8 grid gap-8 md:grid-cols-2">
                      <div>
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
                          <Layers className="h-5 w-5 text-[#9B5CF6]" />
                          What We Offer
                        </h3>
                        <ul className="space-y-3">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-[#A1A1AA]">
                              <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-[#9B5CF6]" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
                          <Zap className="h-5 w-5 text-[#9B5CF6]" />
                          Benefits
                        </h3>
                        <div className="space-y-3">
                          {service.benefits.map((benefit) => (
                            <div key={benefit} className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                              <span className="h-2 w-2 rounded-full bg-[#9B5CF6]" />
                              {benefit}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Link to="/contact" className="btn-glow mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black">
                      Get Started
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </div>

                  <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-10 shadow-[0_0_60px_rgba(124,58,237,0.18)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(124,58,237,0.32),transparent_45%)]" />
                    <div className="relative flex h-full min-h-[260px] items-center justify-center">
                      <div className="flex h-36 w-36 items-center justify-center rounded-[2rem] border border-[#7C3AED]/50 bg-[#7C3AED]/10">
                        <service.icon className="h-20 w-20 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Our Simple Process</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">We make it easy to get started and deliver results fast.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {processSteps.map((process, index) => (
              <div key={process.step} className="dark-card text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 text-xl font-bold text-white">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold text-white">{process.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">{process.description}</p>
                {index < 3 && <ArrowRight className="mx-auto mt-5 hidden h-5 w-5 text-[#52525B] md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] rounded-2xl border border-[#7C3AED]/40 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.26),#0A0A0A_48%,#000_100%)] px-6 py-16 text-center shadow-[0_0_60px_rgba(124,58,237,0.25)]">
          <h2 className="text-4xl font-bold tracking-[-0.02em]">Ready to Get Started?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#A1A1AA]">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-glow rounded-full bg-white px-7 py-3.5 font-semibold text-black">
              Get Free Quote
            </Link>
            <Link to="/pricing" className="btn-ghost-fill rounded-full border border-[#2A2A2A] px-7 py-3.5 font-semibold text-white">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
