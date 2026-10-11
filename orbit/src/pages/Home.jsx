import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import Timeline from '../components/Timeline';
import SquishyPricing from '../components/SquishyPricing';
import { Marquee } from '../components/ui/marquee';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  LineChart,
  MessageSquare,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Star,
  Stethoscope,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

const Home = () => {
  const [openFaq, setOpenFaq] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState('retail');

  const integrations = [
    'OpenAI',
    'WhatsApp API',
    'Anthropic Claude',
    'React & Next.js',
    'Node.js',
    'Python',
    'PostgreSQL',
    'Supabase',
    'Stripe',
    'HubSpot',
    'Zapier',
    'Shopify',
    'Google Workspace',
    'Meta Business',
  ];

  const services = [
    {
      icon: Globe,
      badge: 'Web Engineering',
      title: 'High-Performance Web Platforms',
      description:
        'Custom-engineered web applications, brand portals, and conversion-optimized storefronts built for lightning speed and search visibility.',
      features: ['Modern React & Next.js Stacks', 'SEO & Core Web Vitals Optimization', 'Headless CMS Integration', 'Mobile-First Architecture'],
      link: '/services#web',
    },
    {
      icon: Cpu,
      badge: 'AI Automation',
      title: 'Intelligent Workflow Automation',
      description:
        'Eliminate repetitive manual bottlenecks by orchestrating your business data across apps, spreadsheets, and customer touchpoints.',
      features: ['Autonomous Task Orchestration', 'Multi-System Data Sync', 'Document Parsing & OCR', 'Error Handling & Audit Logs'],
      link: '/services#ai-automation',
    },
    {
      icon: Bot,
      badge: 'Conversational AI',
      title: 'AI WhatsApp & Web Assistants',
      description:
        '24/7 intelligent chat agents trained strictly on your business documentation, catalog, and rules to qualify leads and resolve support tickets.',
      features: ['WhatsApp Business API Routing', 'Human Handoff Protocols', 'CRM & Ticket Creation', 'Multi-Language Support'],
      link: '/services#ai-automation',
    },
    {
      icon: Database,
      badge: 'Custom Software',
      title: 'Bespoke Software & Cloud Systems',
      description:
        'Purpose-built internal tools, inventory management, ERP modules, and customer portals tailored to your exact operational logic.',
      features: ['Cloud POS & Inventory Engines', 'Role-Based Access Security', 'Custom REST & GraphQL APIs', 'Automated Financial Reports'],
      link: '/services#software',
    },
    {
      icon: Layers,
      badge: 'Enterprise AI',
      title: 'Custom Knowledge Copilots (RAG)',
      description:
        'Give your team instant semantic access to standard operating procedures, contracts, and technical data through a secure private AI interface.',
      features: ['Retrieval-Augmented Generation', 'Secure Local or Cloud Vector Stores', 'Role-Sensitive Access Control', 'Citation-Backed Answers'],
      link: '/services#ai-automation',
    },
    {
      icon: Search,
      badge: 'Growth Engine',
      title: 'Technical SEO & Digital Marketing',
      description:
        'Data-driven digital growth strategies designed to dominate local and international search queries and turn traffic into paying clients.',
      features: ['Technical & Structural SEO Audits', 'Local Map Pack Optimization', 'Performance Analytics Dashboards', 'Paid Campaign Infrastructure'],
      link: '/services#seo',
    },
  ];

  const problemSolutions = [
    {
      problem: 'Slow Lead Response Times',
      cause: 'Prospects slip away when inquiries sit unaddressed for hours outside business hours.',
      solution: 'AI WhatsApp & Web Lead Qualifier',
      impact: 'Instant response in < 3 seconds, automatic lead qualification, and CRM logging.',
      icon: MessageSquare,
    },
    {
      problem: 'Repetitive Data Entry & Invoicing',
      cause: 'Staff spend dozens of hours transcribing physical invoices, receipts, and order forms.',
      solution: 'Automated Document & Invoice Processing',
      impact: 'Eliminates 90% of manual transcription with 99.8% field extraction accuracy.',
      icon: FileText,
    },
    {
      problem: 'High Customer Support Volume',
      cause: 'Frontline agents answer the same routine questions dozens of times every day.',
      solution: 'Domain-Trained Knowledge Assistant',
      impact: 'Resolves 65%+ of tier-1 support queries instantly while escalating complex tickets.',
      icon: Bot,
    },
    {
      problem: 'Disconnected Business Tools',
      cause: 'Orders, inventory, and accounting live in silos, creating discrepancies and delays.',
      solution: 'Unified API & Process Orchestration',
      impact: 'Seamless two-way data sync between WhatsApp, POS, CRM, and cloud accounting.',
      icon: Zap,
    },
    {
      problem: 'Outdated & Slow Website',
      cause: 'Clunky templates with slow loading speeds lose customers and rank poorly on Google.',
      solution: 'Modern High-Speed Web Engineering',
      impact: 'Sub-second page loads, 95+ Google PageSpeed scores, and doubled conversion rates.',
      icon: Globe,
    },
    {
      problem: 'Blind Decision Making',
      cause: 'Key performance metrics are scattered across spreadsheets with no live visibility.',
      solution: 'Real-Time Operational Analytics',
      impact: 'Single-pane executive dashboard tracking revenue, lead velocity, and fulfillment.',
      icon: LineChart,
    },
  ];

  const processStages = [
    {
      step: '01',
      title: 'Discovery & Workflow Audit',
      description:
        'We examine your operational processes, toolstack, and pain points to pinpoint high-ROI opportunities for automation and engineering.',
    },
    {
      step: '02',
      title: 'Architecture & Solution Design',
      description:
        'We draft a detailed technical specification, data schema, timeline, and fixed transparent investment proposal before writing any code.',
    },
    {
      step: '03',
      title: 'Engineering & Custom Integration',
      description:
        'Our developers build robust software, configure AI models, and implement reliable API pipelines with clean modular code.',
    },
    {
      step: '04',
      title: 'Testing, QA & Team Onboarding',
      description:
        'Rigorous automated and manual quality checks guarantee security and performance. We train your staff so adoption is immediate.',
    },
    {
      step: '05',
      title: 'Production Launch & 24/7 SLA Support',
      description:
        'We handle zero-downtime deployment, continuous monitoring, and ongoing maintenance to keep your systems fast and resilient.',
    },
  ];

  const whyChooseUs = [
    {
      metric: '70%+',
      title: 'Time & Cost Efficiency',
      description:
        'Cut overhead on routine administrative chores and free your core talent to focus on revenue-generating strategy.',
      icon: Clock,
    },
    {
      metric: '99.8%',
      title: 'Eliminate Operational Errors',
      description:
        'Automated workflows process documents, orders, and customer data with machine accuracy, avoiding costly manual mistakes.',
      icon: Shield,
    },
    {
      metric: '10x',
      title: 'Scale Without Linear Hiring',
      description:
        'Expand transaction and customer volume smoothly without having to double administrative headcounts or desk space.',
      icon: TrendingUp,
    },
    {
      metric: '24/7',
      title: 'Reliable Support & Partnership',
      description:
        'We are not a fly-by-night freelancer. We offer long-term engineering maintenance, uptime monitoring, and iterative feature growth.',
      icon: Users,
    },
  ];

  const industries = {
    retail: {
      name: 'Retail & E-commerce',
      icon: ShoppingBag,
      headline: 'Omnichannel POS, Live Inventory & Automated Reordering',
      description:
        'Unify your in-store sales counters with online storefronts. Automatically sync product inventory, alert suppliers when stock dips below safety thresholds, and broadcast WhatsApp order updates.',
      highlights: ['Point of Sale (POS) Integrations', 'Automated WhatsApp Abandoned Cart & Tracking', 'Real-Time Stock Alerts across Multiple Outlets'],
    },
    healthcare: {
      name: 'Healthcare & Clinics',
      icon: Stethoscope,
      headline: 'Patient Booking, Reminders & Triage Routing',
      description:
        'Automate appointment scheduling, pre-visit paperwork, and automated SMS/WhatsApp reminders to eliminate clinic no-shows while protecting sensitive patient data.',
      highlights: ['Self-Service Patient Scheduling', 'Automated Follow-up & Prescription Reminders', 'Secure Doctor Availability Calendars'],
    },
    tourism: {
      name: 'Tourism & Hospitality',
      icon: Globe,
      headline: 'Direct Booking Portals & Multi-Currency Gateways',
      description:
        'Empower international travelers to discover packages, check real-time room or vehicle availability, and pay securely online without expensive platform commissions.',
      highlights: ['Interactive Tour Itinerary Builders', 'Stripe & Local Payment Gateways', 'Instant Multi-Currency Quotation Engines'],
    },
    services: {
      name: 'Professional Services',
      icon: Briefcase,
      headline: 'Client Onboarding, Document Verification & Invoicing',
      description:
        'Streamline client intake for law firms, consultancies, and agencies. Collect KYC files, auto-populate contracts, and send automated billing milestones.',
      highlights: ['Automated Intake Questionnaire & KYC', 'Automated Invoicing & Payment Reconciliation', 'Client Portal for File Collaboration'],
    },
    construction: {
      name: 'Construction & Real Estate',
      icon: Building,
      headline: 'Project Milestone Tracking & Property Portals',
      description:
        'Digital platforms to showcase residential listings, capture high-intent property inquiries, and track subcontractor material requests.',
      highlights: ['Property Listing Engine with Virtual Tours', 'Material Requisition Approval Chains', 'Direct Agent WhatsApp Connect'],
    },
  };

  const testimonials = [
    {
      quote:
        'Orbit Solution engineered a custom AI RAG retrieval assistant for our automotive network. It parses complex mechanical guides and delivers instant, verified answers to our mechanics and client advisors. Our turnaround times improved dramatically.',
      name: 'Julian Vance',
      role: 'Operations Director',
      company: 'Car Expert Automotive (Australia)',
      tag: 'AI RAG & Workflow',
    },
    {
      quote:
        'Their team built our cloud POS and multi-warehouse inventory engine from the ground up. Invoicing speed doubled, stock discrepancies dropped to near zero, and our branch managers can monitor sales live on mobile.',
      name: 'Dinesh Sterling',
      role: 'Managing Director',
      company: 'Sterling Retail Logistics (Melbourne, Australia)',
      tag: 'Custom Cloud Software',
    },
    {
      quote:
        'Our new reservation platform generated a 140% increase in direct inquiries within 60 days. The design feels world-class, loads instantly on mobile, and the automated booking alerts save us hours every morning.',
      name: 'Sarah Jenkins',
      role: 'Director of Growth',
      company: 'Pacific Horizon Experiences (Sydney, Australia)',
      tag: 'Web Engineering & Automation',
    },
  ];

  const faqs = [
    {
      question: 'What types of businesses do you work with?',
      answer:
        'We work with Australian sole operators, growing SMBs, and mid-market enterprises across Sydney, Melbourne, Brisbane, Perth, and nationwide. Whether you need a high-converting web platform, bespoke operational software, or autonomous AI workflows, we tailor every solution to Australian commercial standards.',
    },
    {
      question: 'Do we need technical expertise to manage the systems you build?',
      answer:
        'Not at all. We build intuitive, user-friendly dashboards and admin interfaces designed for non-technical teams. Furthermore, we provide comprehensive handover documentation, live staff training sessions, and ongoing maintenance support so you never feel stranded.',
    },
    {
      question: 'How long does a typical project take to design and launch?',
      answer:
        'Timelines depend on scope. A high-performance business website or focused automation workflow typically launches within 2 to 3 weeks. Complex multi-branch software, custom ERPs, or extensive AI agent integrations typically take between 4 to 8 weeks with clearly defined milestones.',
    },
    {
      question: 'Can your automation and AI systems integrate with our existing software?',
      answer:
        'Yes. We specialize in API orchestration and custom connectors. We can connect with WhatsApp Business, Google Workspace, Microsoft 365, HubSpot, Zoho, Shopify, Stripe, QuickBooks, and proprietary internal databases.',
    },
    {
      question: 'How do you protect our private company and customer data with AI?',
      answer:
        'Security and confidentiality are fundamental. When deploying AI models or RAG knowledge systems, your proprietary business data is never used to train public foundation models. We use isolated enterprise instances, encrypted vector databases, and secure tokenized authentication.',
    },
    {
      question: 'What is your process to get started?',
      answer:
        'Everything begins with a free 30-minute consultation. We review your current bottlenecks, evaluate feasibility, and present a practical solution blueprint with transparent pricing and deliverables within 48 hours.',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Orbit Solution | Web Engineering, Custom Software & AI Automation"
        description="Orbit Solution designs and builds fast websites, custom business software, and AI automation systems that eliminate manual bottlenecks and scale revenue."
        canonical="https://www.orbitsolution.site/"
      />

      {/* ── 1. Hero Section ───────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-white/[0.08] px-4 pt-20 pb-24 md:pt-28 md:pb-32">
        {/* Subtle radial ambient glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30">
          <div className="h-[450px] w-[720px] rounded-full bg-gradient-to-tr from-blue-600/30 via-indigo-600/25 to-cyan-500/20 blur-[130px]" />
        </div>

        <div className="section-container relative z-10 text-center">
          {/* Eyebrow badge */}
          <div className="reveal-up mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span>AUSTRALIA&apos;S PREMIER AI &amp; DIGITAL ENGINEERING STUDIO</span>
          </div>

          {/* Main Headline */}
          <h1 className="reveal-up mx-auto max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.10]">
            Bespoke Software &amp; AI Systems Built to{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
              Scale Your Revenue
            </span>
          </h1>

          {/* Subtitle */}
          <p className="reveal-up mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            We replace fragmented tools and manual overhead with high-performance web platforms,
            autonomous AI automation pipelines, and custom enterprise software designed for ambitious Australian businesses.
          </p>

          {/* CTAs */}
          <div className="reveal-up mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto shadow-lg shadow-blue-500/20">
              Book a Strategy Call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/services" className="btn-secondary w-full sm:w-auto">
              Explore Services
            </Link>
          </div>

          {/* Social Proof Avatar Stack */}
          <div className="reveal-up mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex -space-x-3 overflow-hidden p-1">
              {[
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
              ].map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Client avatar ${idx + 1}`}
                  className="inline-block h-10 w-10 rounded-full border-2 border-[#05070f] object-cover shadow"
                />
              ))}
            </div>
            <div className="flex flex-col items-center sm:items-start text-xs">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                ))}
                <span className="font-bold text-white ml-1 text-sm">4.9/5</span>
              </div>
              <p className="text-zinc-400 font-medium">
                Trusted by 30+ Australian CEOs, founders &amp; operations leaders
              </p>
            </div>
          </div>

          {/* Key Trust Pillars */}
          <div className="reveal-up mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-white/[0.08] pt-8 text-left max-w-4xl mx-auto">
            <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">100% Code Ownership</h4>
                <p className="text-xs text-zinc-400">Complete IP transfer on launch</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Sydney Tech Lead</h4>
                <p className="text-xs text-zinc-400">Direct senior engineer access</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Fast Time-to-Market</h4>
                <p className="text-xs text-zinc-400">Production sprints in 2–4 weeks</p>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="reveal-up mt-10 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white font-mono">14d</div>
              <div className="mt-1 text-xs text-zinc-400">Average MVP Sprint</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white font-mono">99.8%</div>
              <div className="mt-1 text-xs text-zinc-400">Uptime &amp; Reliability</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white font-mono">100%</div>
              <div className="mt-1 text-xs text-zinc-400">Code &amp; IP Ownership</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-white font-mono">24/7</div>
              <div className="mt-1 text-xs text-zinc-400">Technical Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Integration & Tech Ecosystem Marquee ────────────── */}
      <section className="border-b border-white/[0.08] bg-[#070a12] py-10">
        <div className="section-container mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            CONNECT INTELLIGENCE WITH THE TOOLS YOU ALREADY USE
          </p>
        </div>
        <Marquee
          duration={32}
          pauseOnHover={true}
          fade={true}
          fadeAmount={12}
          className="py-1"
        >
          {integrations.map((tool) => (
            <div
              key={tool}
              className="mx-3 flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-tight text-zinc-300 transition-all duration-200 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white hover:scale-105 cursor-pointer shadow-sm group"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 group-hover:scale-125 transition-transform" />
              <span>{tool}</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* ── 3. Core Services Grid ─────────────────────────────── */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="reveal-up max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Services Tailored to Your Needs
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              End-to-End Digital Engineering for Modern Businesses
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              We don&apos;t just install templates. We build reliable, maintainable platforms and automation pipelines
              that directly drive revenue and operational speed.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="dark-card reveal-up flex flex-col justify-between"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-white">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <span className="text-[11px] font-medium text-zinc-400">{service.badge}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c4c4c4]">{service.description}</p>

                  <ul className="mt-6 space-y-2 border-t border-white/[0.08] pt-5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="h-3.5 w-3.5 flex-none text-zinc-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Problem -> Solution Matrix ─────────────────────── */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="reveal-up text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Practical Business Impact
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              How We Use Technology to Solve Real Business Problems
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              Every solution we deliver is focused on one metric: removing friction from your daily operation so you can
              operate faster with fewer errors.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {problemSolutions.map((item, index) => (
              <div
                key={item.problem}
                className="dark-card reveal-up"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-white">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">{item.problem}</h3>
                </div>

                <div className="mt-4 text-xs text-zinc-400 leading-relaxed">
                  <strong className="text-zinc-300">Bottleneck:</strong> {item.cause}
                </div>

                <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#090d16] p-4">
                  <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {item.solution}
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-300 leading-relaxed">{item.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Delivery Process (From Idea to Live) ───────────── */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="reveal-up max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Structured Methodology
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              How Orbit Solution Gets You From Idea to Live
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              No ambiguous handoffs or endless delays. We adhere to a transparent, 5-stage engineering sprint with weekly
              check-ins and clear deliverables.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processStages.map((stage, idx) => (
              <div
                key={stage.step}
                className="dark-card reveal-up relative flex flex-col justify-between"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div>
                  <span className="text-xs font-bold tracking-widest text-zinc-500 font-mono">
                    STAGE {stage.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">{stage.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#c4c4c4]">{stage.description}</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 border-t border-white/[0.06] pt-3">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  <span>Verified Milestones</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5.5 Interactive System Evolution Timeline ─────────── */}
      <Timeline
        title="Evolution Roadmap"
        periodLabel="2025 – 2026 Rollout"
        activeColor="#3b82f6"
        backgroundColor="#05070f"
        textColor="#ffffff"
        mutedTextColor="#a1a1aa"
        imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
        imageAlt="Modern system architecture and cloud telemetry"
      />

      {/* ── 6. Why Businesses Choose Us ───────────────────────── */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="reveal-up lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Tangible Business Advantage
              </span>
              <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
                Why Businesses Choose Us as Their Technology Partner
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#c4c4c4]">
                In a digital landscape filled with bloated templates and unfulfilled promises, Orbit Solution delivers
                clean, reliable software that performs day after day.
              </p>
              <div className="mt-8">
                <Link to="/about" className="btn-outline">
                  Read About Our Philosophy &rarr;
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {whyChooseUs.map((item, idx) => (
                <div
                  key={item.title}
                  className="dark-card reveal-up"
                  style={{ transitionDelay: `${idx * 60}ms` }}
                >
                  <div className="text-3xl font-extrabold text-white font-mono">{item.metric}</div>
                  <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#c4c4c4]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Solutions Across Industries ────────────────────── */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="reveal-up text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Sector Specialization
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              Automation &amp; Web Systems Across Industries
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              Every industry has distinct operational nuances. See how we engineer custom software and automated flows
              for your sector.
            </p>
          </div>

          {/* Industry Tabs */}
          <div className="reveal-up mt-10 flex flex-wrap items-center justify-center gap-2">
            {Object.entries(industries).map(([key, ind]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveIndustry(key)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all ${
                  activeIndustry === key
                    ? 'bg-white text-[#05070f]'
                    : 'border border-white/[0.1] bg-white/[0.02] text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <ind.icon className="h-3.5 w-3.5" />
                <span>{ind.name}</span>
              </button>
            ))}
          </div>

          {/* Active Industry Showcase */}
          <div className="reveal-up mt-8 rounded-2xl border border-white/[0.1] bg-[#0c101a] p-8 md:p-10">
            <div className="max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                {industries[activeIndustry].name} Use Case
              </span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                {industries[activeIndustry].headline}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#c4c4c4]">
                {industries[activeIndustry].description}
              </p>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <div className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                  Key Capabilities Deployed
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {industries[activeIndustry].highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-white/[0.06] bg-[#080b13] p-3 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="h-4 w-4 flex-none text-emerald-400 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7.5 Transparent Australian Pricing ────────────────── */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="reveal-up text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Australian Business Pricing
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              Transparent, High-Impact Pricing
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              Clear monthly tiers billed in Australian Dollars (AUD) with zero lock-in contracts. Designed to deliver measurable ROI for Australian companies.
            </p>
          </div>

          <SquishyPricing />
        </div>
      </section>

      {/* ── 8. Client Testimonials ────────────────────────────── */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="reveal-up text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Verified Client Momentum
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              Trusted by Ambitious Business Leaders
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">
              Real outcomes delivered for Australian SMBs, mid-market operators, and scaling enterprises.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((test, idx) => (
              <div
                key={test.name}
                className="dark-card reveal-up flex flex-col justify-between"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-200 italic">&ldquo;{test.quote}&rdquo;</p>
                </div>

                <div className="mt-8 border-t border-white/[0.08] pt-5">
                  <div className="font-semibold text-white text-sm">{test.name}</div>
                  <div className="text-xs text-zinc-400">{test.role}</div>
                  <div className="text-xs font-medium text-zinc-500 mt-1">{test.company}</div>
                  <div className="mt-3 inline-block rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-zinc-300">
                    {test.tag}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Frequently Asked Questions ─────────────────────── */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container max-w-4xl">
          <div className="reveal-up text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">FAQ</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-[#c4c4c4]">
              Clear answers to common questions about our delivery, pricing, and AI architecture.
            </p>
          </div>

          <div className="reveal-up mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 text-left font-semibold text-white text-base sm:text-lg hover:text-zinc-300 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-none text-zinc-400 transition-transform duration-200 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="mt-4 text-sm sm:text-base leading-relaxed text-[#c4c4c4]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Final Conversion CTA ──────────────────────────── */}
      <section className="section-padding bg-[#090d16]">
        <div className="section-container text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Ready to Accelerate Growth?
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white leading-tight">
            Stop Wasting Valuable Hours on Repetitive Manual Work
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Book a complimentary 30-minute discovery call. We will review your current website, software stack, or
            bottlenecks and map out an actionable technical roadmap.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              Get Your Free Strategy Blueprint
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+61280009410"
              className="btn-secondary w-full sm:w-auto"
            >
              Call +61 2 8000 9410
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-zinc-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>No long-term lock-in</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Transparent fixed pricing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Response within 24h</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
