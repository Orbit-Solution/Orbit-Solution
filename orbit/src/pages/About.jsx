import { Award, CheckCircle2, Clock, Eye, Heart, Layers, Lock, Shield, Sparkles, Target, TrendingUp, Users, Zap } from 'lucide-react';
import SEO from '../components/SEO';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Trustworthy',
      description: 'We build long-term relationships based on honesty and transparency.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We stay ahead with the latest technologies and industry best practices.',
    },
    {
      icon: Heart,
      title: 'Client-First',
      description: 'Your success is our mission. We go above and beyond for every client.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We deliver excellence in every project, no matter the size.',
    },
  ];

  const team = [
    {
      name: 'Development Team',
      role: 'Expert Developers',
      description: 'Full-stack developers skilled in modern web and mobile technologies.',
      icon: Users,
    },
    {
      name: 'Design Team',
      role: 'Creative Designers',
      description: 'UI/UX specialists creating beautiful, user-friendly interfaces.',
      icon: Target,
    },
    {
      name: 'Marketing Team',
      role: 'Digital Marketers',
      description: 'Growth experts driving results through strategic campaigns.',
      icon: TrendingUp,
    },
  ];

  const commitments = [
    {
      icon: Layers,
      title: 'Modern-First Architecture',
      description: 'Built exclusively on modern, high-velocity stacks—Next.js, React, FastAPI, Python, Supabase, and Cloudflare. Zero legacy PHP baggage, obsolete frameworks, or bloated WordPress installs.',
      badge: 'Zero Tech Debt',
    },
    {
      icon: Users,
      title: 'Direct Senior Engineer Access',
      description: 'You communicate directly with the engineers designing and writing your software. No account managers playing telephone, no lost requirements, and no outsourced junior developers.',
      badge: 'Direct Access',
    },
    {
      icon: Clock,
      title: 'Agile 14-Day Delivery Sprints',
      description: 'We do not spend months in endless meetings before writing code. We deliver working, testable software in focused 2-week iterations with weekly live staging demonstrations.',
      badge: 'Rapid Shipping',
    },
    {
      icon: Lock,
      title: '100% Code & Asset Ownership',
      description: 'Zero vendor lock-in. Full commercial IP rights, clean Git repositories, environment configurations, and database credentials are fully transferred to your company upon launch.',
      badge: 'Full IP Rights',
    },
    {
      icon: CheckCircle2,
      title: 'Deterministic Milestone Pricing',
      description: 'Every project quote is locked to transparent, clearly defined scope deliverables. No surprise agency retainers, hidden hourly overages, or unexpected billing surprises.',
      badge: 'Fixed Scope',
    },
    {
      icon: Sparkles,
      title: 'AI-Native Systems by Default',
      description: 'Every web system and operational workflow we architect is built from day one to leverage autonomous automation workflows, intelligent LLM agents, and real-time webhook pipelines.',
      badge: 'Future-Proof',
    },
  ];

  const segments = [
    {
      title: 'Small Businesses',
      description: 'Local shops, restaurants, salons, and service providers looking to grow their customer base online.',
      examples: 'Retail, Food & Beverage, Beauty, Services',
    },
    {
      title: 'Medium Enterprises',
      description: 'Established companies needing custom software, better systems, or digital transformation.',
      examples: 'Manufacturing, Trading, Healthcare, Education',
    },
    {
      title: 'Startups',
      description: 'New ventures needing MVP development, branding, and go-to-market digital strategies.',
      examples: 'Tech Startups, E-commerce, SaaS, Apps',
    },
    {
      title: 'Professional Services',
      description: 'Consultants, lawyers, accountants, and agencies requiring professional websites.',
      examples: 'Legal, Financial, Consulting, Creative',
    },
    {
      title: 'E-commerce Businesses',
      description: 'Online stores needing robust platforms, inventory systems, and digital marketing.',
      examples: 'Fashion, Electronics, Groceries, Handmade',
    },
    {
      title: 'Non-Profits & NGOs',
      description: 'Organizations needing affordable websites and donation management systems.',
      examples: 'Charities, Foundations, Community Groups',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="About Orbit Solution | Modern Web & AI Engineering Team"
        description="Learn about Orbit Solution, our modern software engineering standards, agile delivery commitments, and our mission to build high-performance digital systems."
        canonical="https://www.orbitsolution.site/about"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.orbitsolution.site/" },
              { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://www.orbitsolution.site/about" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "name": "About Orbit Solution",
            "url": "https://www.orbitsolution.site/about",
            "description": "Information about Orbit Solution, engineering standards, team, and delivery philosophy.",
            "mainEntity": {
              "@type": "Organization",
              "name": "Orbit Solution",
              "url": "https://www.orbitsolution.site"
            }
          }
        ]}
      />
      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            About Orbit Solution
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Modern Web Engineering, Custom Software &amp; AI Systems
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Empowering growing businesses and forward-thinking enterprises with reliable websites, bespoke cloud software, and intelligent AI automation workflows.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container grid gap-6 md:grid-cols-2">
          <div className="dark-card">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-white">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-white">Our Mission</h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4c4c4]">
              To engineer professional, durable digital solutions that are accessible, maintainable, and built for real business ROI. We believe every enterprise deserves a robust digital backbone and the tools to scale without friction.
            </p>
          </div>

          <div className="dark-card">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-white">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="text-2xl font-bold text-white">Our Vision</h2>
            <p className="mt-4 text-base leading-relaxed text-[#c4c4c4]">
              To be Australia&apos;s leading high-trust digital engineering partner, recognized for exceptional architectural quality, transparent delivery, and cutting-edge automation expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Our Motivation</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Why Orbit Solution Exists</h2>
            <p className="mt-4 text-base sm:text-lg text-[#c4c4c4]">We bridge the gap between expensive enterprise agencies and brittle freelancer work.</p>
          </div>

          <div className="dark-card p-8 md:p-12 space-y-6 text-base leading-relaxed text-[#c4c4c4]">
            <p>
              Too many businesses invest in generic websites or half-baked software that break down within months. Hidden fees, technical debt, and lack of ongoing support leave leadership frustrated.
            </p>
            <p>
              <strong className="text-white">Orbit Solution was founded to change this dynamic.</strong> We combine modern software engineering rigor with deep commercial understanding to deliver systems that scale smoothly under load.
            </p>
            <p>
              Our team includes experienced full-stack developers, UI engineers, and AI specialists who value durability and customer trust above hype.
            </p>
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#090d16] p-6">
              <p className="font-medium text-white italic">
                &ldquo;Every business deserves software that runs reliably day in and day out, freeing human talent for strategic growth.&rdquo;
              </p>
              <p className="mt-2 text-xs text-zinc-400">— The Orbit Solution Engineering Team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Target Audiences</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Who We Serve</h2>
            <p className="mt-4 text-base text-[#c4c4c4]">We partner with organizations across varied operational stages.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {segments.map((segment) => (
              <div key={segment.title} className="dark-card">
                <h3 className="text-lg font-bold text-white">{segment.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c4c4c4]">{segment.description}</p>
                <div className="mt-4 text-xs font-medium text-zinc-400 border-t border-white/[0.06] pt-3">
                  {segment.examples}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Guiding Standards</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Our Core Engineering Values</h2>
            <p className="mt-4 text-base text-[#c4c4c4]">The principles that direct every line of code and customer commitment.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="dark-card text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-white">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{value.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#c4c4c4]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Standards & Commitments */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Our Modern Standard</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">How We Build: The Orbit Advantage</h2>
            <p className="mt-4 text-base text-[#c4c4c4]">
              We founded Orbit Solution with a clean slate—free from legacy technical debt, slow agency bureaucracy, and bloated retainers. Here is what we guarantee on every build.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map((item) => (
              <div key={item.title} className="dark-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-white">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="rounded-full border border-white/[0.1] bg-white/[0.02] px-3 py-1 text-[11px] font-medium text-zinc-400">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#c4c4c4]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-[#090d16]">
        <div className="section-container text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Next Steps</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Let&apos;s Build Something Durable Together</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Partner with an agile engineering team committed to technical precision, speed, and long-term business ROI.
          </p>
          <div className="mt-8 flex justify-center">
            <a href="/contact" className="btn-primary">
              Start Your Project Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
