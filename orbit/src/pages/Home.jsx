import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SEO from '../components/SEO';
import {
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle,
  ChevronDown,
  Code,
  Database,
  Gauge,
  Globe,
  Layers,
  Lock,
  Megaphone,
  Play,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Users,
  Wand2,
  Zap,
} from 'lucide-react';

const Home = () => {
  const [activeTab, setActiveTab] = useState('build');
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [cycleIndex, setCycleIndex] = useState(0);

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Professional, responsive websites that convert visitors into customers.',
      features: ['Business Websites', 'E-commerce', 'Landing Pages', 'Redesign'],
    },
    {
      icon: Code,
      title: 'AI Automation',
      description: 'AI powered solutions to streamline your business processes and boost efficiency.',
      features: ['ChatBot', 'WhatsApp Integration', 'Sales Automation', 'AI powered Dashboards'],
    },
    {
      icon: Smartphone,
      title: 'Social Media Handling',
      description: 'Enhance your online presence with engaging social media management services.',
      features: ['Facebook', 'Instagram', 'Tiktok', 'Linkedin'],
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Show your bussiness presence in Sri Lanka with targeted digital marketing strategies and campaigns.',
      features: ['Social Media', 'Google Ads', 'Content Marketing', 'Branding'],
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality',
    },
    {
      icon: Shield,
      title: 'Reliable Support',
      description: '24/7 customer support and maintenance services',
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our priority, always',
    },
    {
      icon: Award,
      title: 'Affordable Pricing',
      description: 'Competitive rates without compromising quality',
    },
  ];

  const testimonials = [
    {
      name: 'Car Expert',
      title: 'Automotive Network',
      company: 'Australia',
      text: 'The AI RAG system developed by Orbit Solution revolutionized how we interact with our customers. It is intelligent, lightning-fast, and always accurate.',
      initials: 'CE',
      logo: 'AU',
    },
    {
      name: 'Ceylon Retail Hub',
      title: 'Operations Director',
      company: 'Sri Lanka',
      text: 'Orbit Solution delivered our custom POS and inventory system ahead of schedule. Our daily transaction speed improved significantly.',
      initials: 'CR',
      logo: 'LK',
    },
    {
      name: 'Lanka Voyages',
      title: 'Managing Director',
      company: 'Sri Lanka',
      text: 'Our new booking website doubled our inquiries within the first month of launch. The team is dedicated, communicative, and truly skilled.',
      initials: 'LV',
      logo: 'LK',
    },
  ];

  const tabs = {
    build: {
      label: 'Build',
      icon: Wand2,
      eyebrow: 'Launch-ready systems',
      title: 'Professional websites, custom software, and digital marketing services.',
      metrics: ['7 day launch map', '12 active workflows', '98% uptime'],
    },
    mix: {
      label: 'Mix',
      icon: Layers,
      eyebrow: 'Connected operations',
      title: 'AI powered solutions to streamline your business processes and boost efficiency.',
      metrics: ['CRM sync', 'WhatsApp routing', 'Analytics live'],
    },
    run: {
      label: 'Run',
      icon: Gauge,
      eyebrow: 'Always improving',
      title: 'Keep your systems secure, updated, and running smoothly.',
      metrics: ['24/7 support', 'Security updates', 'Monthly insights'],
    },
  };

  const partnerLogos = ['Meta', 'Google', 'Shopify', 'WhatsApp', 'Stripe', 'HubSpot', 'Notion', 'Slack'];
  const integrationLogos = ['Analytics', 'Search', 'CRM', 'Email', 'Ads', 'Payments', 'Inventory', 'Support'];
  const cycleWords = ['Websites', 'Automation', 'Marketing', 'Growth'];

  const faqs = [
    {
      question: 'What services can Orbit Solution handle?',
      answer: 'We provide professional websites, custom software, AI automation, social media handling, digital marketing, SEO, and ongoing support.',
    },
    {
      question: 'Can you help a growing business start from zero?',
      answer: 'Yes. We can shape the plan, launch the first digital presence, and keep improving it with analytics, automation, and marketing.',
    },
    {
      question: 'Do you provide support after launch?',
      answer: 'Yes. Support and maintenance are part of the way we work, including hosting support, security updates, bug fixes, and improvements.',
    },
    {
      question: 'How do we get started?',
      answer: 'Book a free consultation or request a quote, and we will map the fastest path from your current state to a working digital solution.',
    },
  ];

  const marqueeItems = [...partnerLogos, ...partnerLogos];
  const integrationItems = [...integrationLogos, ...integrationLogos];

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
      { threshold: 0.16 },
    );

    document.querySelectorAll('.reveal-up').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [testimonials.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCycleIndex((current) => (current + 1) % cycleWords.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [cycleWords.length]);

  return (
    <div className="min-h-screen overflow-hidden bg-black text-white">
      <SEO
        title="Orbit Solution | Affordable Web Development & AI Automation Sri Lanka"
        description="Orbit Solution provides affordable website development, AI automation, custom software, and digital marketing services for businesses in Sri Lanka and worldwide."
        canonical="https://orbitsolution.site/"
      />
      {announcementVisible && (
        <div className="sticky top-20 z-40 border-b border-[#1F1F1F] bg-black/75 px-4 py-3 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-3 text-center text-xs text-zinc-400 sm:text-sm">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-1.5 font-medium text-white"
            >
              New: Free digital consultation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              className="text-zinc-500 transition hover:text-white"
              aria-label="Dismiss announcement"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <section className="relative flex min-h-screen items-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-36 h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[130px]" />
        <div className="relative z-10 mx-auto w-full max-w-[1200px] text-center">
          

          <div className="reveal-up mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Transform Your Business Digitally
            <ArrowRight className="h-3.5 w-3.5 text-[#9B5CF6]" />
          </div>

          <h1 className="reveal-up mx-auto max-w-5xl text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl lg:text-[92px]">
            Affordable Digital Solutions for Business Automation 
          </h1>
          <p className="reveal-up mx-auto mt-7 max-w-3xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            We help businesses in Sri Lanka thrive online with professional websites, custom software, and digital marketing services.
          </p>

          <div className="reveal-up mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-glow inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-black">
              Get Free Quote
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/services" className="btn-ghost-fill inline-flex items-center gap-2 rounded-full border border-[#2A2A2A] px-7 py-3.5 font-semibold text-white">
              <Play className="h-4 w-4" />
              View Services
            </Link>
          </div>

          <div className="reveal-up mt-16 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#52525B]">Works with growing business tools</p>
            <div className="marquee-mask overflow-hidden">
              <div className="marquee-track">
                {marqueeItems.map((logo, index) => (
                  <div key={`${logo}-${index}`} className="logo-tile">
                    <span>{logo.slice(0, 2)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="marquee-mask overflow-hidden">
              <div className="marquee-track marquee-reverse">
                {integrationItems.map((logo, index) => (
                  <div key={`${logo}-${index}`} className="logo-pill">
                    {logo}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-y border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-[#7C3AED]/15 blur-[100px]" />
        <div className="mx-auto max-w-[1200px]">
          <div className="reveal-up max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Tailored Digital Solutions</p>
            <h2 className="text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              The control plane for <span className="cycling-word" key={cycleWords[cycleIndex]}>{cycleWords[cycleIndex]}</span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#A1A1AA]">
              From concept to launch and beyond, we provide everything you need to succeed online.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <article key={service.title} className="dark-card reveal-up" style={{ transitionDelay: `${index * 100}ms` }}>
                <service.icon className="mb-6 h-7 w-7 text-[#9B5CF6]" />
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 leading-7 text-[#A1A1AA]">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span key={feature} className="rounded-full border border-[#2A2A2A] px-3 py-1 text-xs text-zinc-400">
                      {feature}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="reveal-up mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">How It Works</p>
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Your success partner in digital transformation</h2>
            <p className="mt-5 text-lg leading-8 text-[#A1A1AA]">
              We combine expertise, affordability, and dedication to deliver exceptional results.
            </p>
          </div>

          <div className="reveal-up mt-12 flex flex-wrap justify-center gap-3">
            {Object.entries(tabs).map(([key, tab]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeTab === key ? 'bg-white text-black' : 'border border-[#2A2A2A] text-[#A1A1AA] hover:border-[#7C3AED] hover:text-white'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="reveal-up mt-10 rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-4 shadow-[0_0_60px_rgba(124,58,237,0.18)]">
            <div className="grid gap-6 rounded-xl border border-[#1F1F1F] bg-black p-6 lg:grid-cols-[0.85fr_1.15fr] lg:p-8">
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">{tabs[activeTab].eyebrow}</p>
                  <h3 className="mt-4 text-3xl font-bold leading-tight text-white">{tabs[activeTab].title}</h3>
                </div>
                <div className="mt-8 space-y-3">
                  {tabs[activeTab].metrics.map((metric) => (
                    <div key={metric} className="flex items-center gap-3 rounded-xl border border-[#1F1F1F] bg-[#111111] px-4 py-3 text-sm text-[#A1A1AA]">
                      <CheckCircle className="h-4 w-4 text-[#9B5CF6]" />
                      {metric}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mockup-panel">
                <div className="mockup-topbar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-xl border border-[#2A2A2A] bg-[#111111] p-4 md:col-span-2">
                    <div className="mb-6 h-3 w-32 rounded-full bg-[#7C3AED]" />
                    <div className="space-y-3">
                      <div className="h-3 rounded-full bg-zinc-800" />
                      <div className="h-3 w-4/5 rounded-full bg-zinc-800" />
                      <div className="h-3 w-2/3 rounded-full bg-zinc-800" />
                    </div>
                    <div className="mt-8 h-44 rounded-xl border border-[#7C3AED]/40 bg-[linear-gradient(135deg,rgba(124,58,237,0.35),rgba(17,17,17,0.6))]" />
                  </div>
                  <div className="space-y-4">
                    {[72, 48, 88].map((value) => (
                      <div key={value} className="rounded-xl border border-[#2A2A2A] bg-[#111111] p-4">
                        <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
                          <span>Signal</span>
                          <span>{value}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-zinc-900">
                          <div className="h-2 rounded-full bg-[#9B5CF6]" style={{ width: `${value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-5 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <article key={benefit.title} className="dark-card reveal-up" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10">
                  <benefit.icon className="h-6 w-6 text-[#9B5CF6]" />
                </div>
                <h3 className="text-2xl font-bold text-white">{benefit.title}</h3>
                <p className="mt-3 leading-7 text-[#A1A1AA]">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="reveal-up mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Testimonials</p>
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Built for businesses that want momentum</h2>
          </div>
          <div className="reveal-up mx-auto mt-12 max-w-4xl rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-8 shadow-[0_0_40px_rgba(124,58,237,0.18)]">
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <div className="flex h-20 w-20 flex-none items-center justify-center rounded-2xl border border-[#7C3AED]/50 bg-[#7C3AED]/10 text-xl font-bold text-white">
                {testimonials[activeTestimonial].initials}
              </div>
              <div>
                <div className="mb-4 flex gap-1 text-[#9B5CF6]">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-2xl font-medium leading-10 text-white">"{testimonials[activeTestimonial].text}"</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{testimonials[activeTestimonial].name}</p>
                    <p className="text-sm text-[#A1A1AA]">
                      {testimonials[activeTestimonial].title}, {testimonials[activeTestimonial].company}
                    </p>
                  </div>
                  <div className="rounded-full border border-[#2A2A2A] px-4 py-2 text-sm font-bold text-zinc-400">
                    {testimonials[activeTestimonial].logo}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-2.5 rounded-full transition-all ${activeTestimonial === index ? 'w-8 bg-white' : 'w-2.5 bg-zinc-700'}`}
                  aria-label={`Show testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-32 sm:px-6 lg:px-8">
        <div className="reveal-up mx-auto grid max-w-[1200px] gap-10 rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-8 shadow-[0_0_60px_rgba(124,58,237,0.16)] lg:grid-cols-2 lg:p-12">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Security</p>
            <h2 className="text-4xl font-bold tracking-[-0.02em]">Keep your systems secure, updated, and running smoothly.</h2>
            <div className="mt-8 space-y-4">
              {['Security updates', 'Hosting support', 'Bug fixes', '24/7 support'].map((item, index) => (
                <div key={item} className="flex gap-4 rounded-xl border border-[#1F1F1F] bg-black px-4 py-4">
                  <span className="text-sm font-bold text-[#9B5CF6]">0{index + 1}</span>
                  <span className="text-[#A1A1AA]">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-[#1F1F1F] bg-black">
            <div className="security-ring h-72 w-72" />
            <div className="security-ring h-52 w-52" />
            <div className="security-ring h-32 w-32" />
            <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#7C3AED]/60 bg-[#7C3AED]/10">
              <Lock className="h-9 w-9 text-white" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="reveal-up mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Integrations</p>
              <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.02em]">Everything your business stack needs to move together</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[...partnerLogos, ...integrationLogos].slice(0, 16).map((logo, index) => (
              <div key={`${logo}-${index}`} className="reveal-up rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-5 text-center text-sm font-semibold text-[#A1A1AA]" style={{ transitionDelay: `${(index % 4) * 80}ms` }}>
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-32 sm:px-6 lg:px-8">
        <div className="reveal-up mx-auto max-w-[1200px] rounded-2xl border border-[#7C3AED]/40 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.26),#0A0A0A_48%,#000_100%)] px-6 py-20 text-center shadow-[0_0_60px_rgba(124,58,237,0.25)]">
          <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Ready to Transform Your Business?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#A1A1AA]">
            Get a free consultation and see how we can help you achieve your digital goals.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-glow inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-semibold text-black">
              Get Free Quote
            </Link>
            <a href="https://wa.me/94767726096" className="btn-ghost-fill inline-flex items-center justify-center rounded-full border border-[#2A2A2A] px-7 py-3.5 font-semibold text-white">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 pb-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="reveal-up text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">FAQ</p>
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Questions before launch</h2>
          </div>
          <div className="reveal-up mt-12 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F]">
            {faqs.map((faq, index) => (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-semibold text-white"
                >
                  {faq.question}
                  <ChevronDown className={`h-5 w-5 flex-none text-[#9B5CF6] transition ${openFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${openFaq === index ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden leading-7 text-[#A1A1AA]">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
