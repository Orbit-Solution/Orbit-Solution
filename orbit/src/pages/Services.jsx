import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { AnimatedBeamDemo } from '../components/ui/animated-beam-demo';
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
      "name": "Website Development Australia",
      "serviceType": "Web Development",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Professional responsive website design, business websites, and e-commerce stores for Australian businesses."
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
      "name": "Mobile App Development Australia",
      "serviceType": "Mobile App Development",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Cross-platform Android and iOS mobile app development for Australian businesses."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "SEO & Growth Services Australia",
      "serviceType": "Search Engine Optimization",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Technical SEO, local SEO, speed optimization, and content strategy for Australian companies."
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Website Maintenance & Support Australia",
      "serviceType": "Website Maintenance",
      "provider": { "@type": "Organization", "name": "Orbit Solution", "url": "https://www.orbitsolution.site" },
      "description": "Security updates, backups, Australian edge hosting support, and performance monitoring."
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Web Engineering, AI Automation & Software Services Australia | Orbit Solution"
        description="Explore high-speed web development, custom software, AI automation, and cloud support from Orbit Solution for businesses across Australia."
        canonical="https://www.orbitsolution.site/services"
        schema={servicesSchema}
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Professional Engineering
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Digital Services Designed for Scalable Growth
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            From high-conversion websites to custom operational platforms, AI workflows, and managed cloud infrastructure — we deliver the technology foundation your business needs to excel.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container space-y-16">
          {mainServices.map((service, index) => {
            const isEven = index % 2 === 0;

            return (
              <article key={service.id} id={service.id} className="scroll-mt-28">
                <div className={`grid items-center gap-8 lg:grid-cols-2 ${isEven ? '' : 'lg:[&>*:first-child]:order-2'}`}>
                  <div className="dark-card">
                    <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1 text-xs font-semibold text-zinc-300">
                      {service.tagline}
                    </span>
                    <h2 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-white">{service.title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-[#c4c4c4]">{service.description}</p>

                    <div className="mt-8 grid gap-8 md:grid-cols-2 border-t border-white/[0.08] pt-6">
                      <div>
                        <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                          <Layers className="h-4 w-4 text-zinc-400" />
                          What We Deliver
                        </h3>
                        <ul className="space-y-2.5">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300">
                              <CheckCircle className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-400" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                          <Zap className="h-4 w-4 text-zinc-400" />
                          Core Benefits
                        </h3>
                        <div className="space-y-2.5">
                          {service.benefits.map((benefit) => (
                            <div key={benefit} className="flex items-center gap-2.5 text-xs text-zinc-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 flex-none" />
                              <span>{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-4">
                      <Link to="/contact" className="btn-primary">
                        Get Started With This Service
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {service.id === 'ai-automation' ? (
                    <div className="flex flex-col gap-3">
                      <AnimatedBeamDemo className="h-[360px] md:h-[390px]" />
                      <div className="text-center text-xs text-zinc-400">
                        Live visualizer: Automated multi-tool pipeline synced with OpenAI &amp; Orbit API
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-white/[0.08] bg-[#0c101a] p-10 flex flex-col items-center justify-center min-h-[300px]">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.03]">
                        <service.icon className="h-12 w-12 text-white" />
                      </div>
                      <div className="mt-5 text-center">
                        <div className="text-base font-bold text-white">{service.title}</div>
                        <div className="text-xs text-zinc-400 mt-1">Enterprise-grade architecture &amp; SLA support</div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Interactive Workflow Integration Showcase ────────── */}
      <section className="section-padding border-b border-white/[0.08] bg-[#060a14] relative overflow-hidden">
        {/* Glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25">
          <div className="h-[400px] w-[650px] rounded-full bg-blue-600/20 blur-[130px]" />
        </div>

        <div className="section-container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                Intelligent Workflow Orchestration
              </span>
              <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                How We Synchronize Your Business In Real Time
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
                Australian enterprises waste hundreds of hours manually transcribing inquiries, documents, and records across isolated software. Orbit Solution builds low-latency pipelines that connect your daily tools directly into autonomous AI logic.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold text-xs">
                    01
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Event Ingestion &amp; Webhooks</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">Captures inbound documents from Drive, inquiries from WhatsApp, and tasks from Notion in milliseconds.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold text-xs">
                    02
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Autonomous LLM Reasoning</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">Cleans, validates, extracts structured JSON fields, and checks business policies with zero human intervention.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold text-xs">
                    03
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Multi-Destination Broadcast</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">Updates accounting systems, alerts account managers, and replies to prospects instantly with audit trails.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/contact" className="btn-primary">
                  Request Custom Pipeline Audit
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <AnimatedBeamDemo className="h-[460px] md:h-[480px]" />
              <div className="mt-4 flex items-center justify-center gap-6 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  99.9% Pipeline Uptime
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  &lt;350ms Sync Latency
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-purple-400" />
                  AES-256 Encryption
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Clear Roadmap
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Our 4-Stage Delivery Framework</h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              We adhere to an agile, transparent execution model with clear milestones and weekly progress updates.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {processSteps.map((process, index) => (
              <div key={process.step} className="dark-card text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-sm font-bold font-mono text-white">
                  {process.step}
                </div>
                <h3 className="text-lg font-bold text-white">{process.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#c4c4c4]">{process.description}</p>
                {index < 3 && <ArrowRight className="mx-auto mt-6 hidden h-4 w-4 text-zinc-600 md:block" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[#090d16]">
        <div className="section-container text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Let&apos;s Build Together
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Ready to Modernize Your Operations?</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Reach out for a free technical consultation. We&apos;ll evaluate your current systems and map out a tailored solution blueprint.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              Get Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pricing" className="btn-secondary w-full sm:w-auto">
              View Pricing Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
