import { Award, Eye, Heart, Shield, Target, TrendingUp, Users, Zap } from 'lucide-react';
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

  const milestones = [
    { year: '2019', event: 'Company Founded', description: 'Started with a vision to help SMBs succeed online' },
    { year: '2020', event: '25+ Projects', description: 'Delivered successful solutions across industries' },
    { year: '2021', event: 'Team Expansion', description: 'Grew our team of talented professionals' },
    { year: '2022', event: '50+ Happy Clients', description: 'Serving businesses across Sri Lanka' },
    { year: '2023', event: 'New Services', description: 'Expanded to mobile apps and AI solutions' },
    { year: '2024', event: '100+ Projects', description: 'Milestone achievement in client satisfaction' },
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
        title="About Orbit Solution | Sri Lankan Web & Software Team"
        description="Learn about Orbit Solution, our journey since 2019, our expert engineering team, and our mission to digitize small and medium businesses in Sri Lanka."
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
            "description": "Information about Orbit Solution, mission, history, and development team.",
            "mainEntity": {
              "@type": "Organization",
              "name": "Orbit Solution",
              "url": "https://www.orbitsolution.site",
              "foundingDate": "2019"
            }
          }
        ]}
      />
      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="relative mx-auto max-w-[1200px] text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            About
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            About Orbit Solution in Sri Lanka
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#A1A1AA]">
            Empowering small and medium businesses with affordable, innovative digital solutions since 2019.
          </p>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-2">
          <div className="dark-card">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10">
              <Target className="h-8 w-8 text-[#9B5CF6]" />
            </div>
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
            <p className="mt-4 text-lg leading-8 text-[#A1A1AA]">
              To make professional digital solutions accessible and affordable for every small and medium business in Sri Lanka. We believe every business deserves a strong online presence and the tools to compete in the digital age.
            </p>
          </div>

          <div className="dark-card">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10">
              <Eye className="h-8 w-8 text-[#9B5CF6]" />
            </div>
            <h2 className="text-3xl font-bold text-white">Our Vision</h2>
            <p className="mt-4 text-lg leading-8 text-[#A1A1AA]">
              To be Sri Lanka's most trusted digital solutions partner, recognized for delivering exceptional value, innovative solutions, and outstanding customer service. We aim to help 1000+ businesses transform digitally by 2030.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Why Orbit Solution Exists</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">We saw a gap in the market and decided to bridge it.</p>
          </div>

          <div className="rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-8 shadow-[0_0_60px_rgba(124,58,237,0.16)] md:p-12">
            <div className="space-y-6 text-lg leading-8 text-[#A1A1AA]">
              <p>
                Many small and medium businesses in Sri Lanka struggle to establish a professional online presence. High costs, technical complexity, and lack of reliable support prevent them from leveraging digital opportunities.
              </p>
              <p>
                <strong className="text-white">We founded Orbit Solution to change this.</strong> We combine technical expertise with business understanding to create solutions that are not just functional, but truly valuable for growing businesses.
              </p>
              <p>
                Our team consists of experienced developers, designers, and marketers who are passionate about helping businesses succeed. We don't just build websites or apps - we create digital growth engines that help our clients achieve their goals.
              </p>
              <div className="mt-8 rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-6">
                <p className="font-semibold text-white">
                  "Every business deserves access to professional digital solutions that drive real results. That's why we're here."
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">- Orbit Solution Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Who We Help</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">We work with businesses of all sizes and industries across Sri Lanka.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {segments.map((segment) => (
              <div key={segment.title} className="dark-card">
                <h3 className="text-xl font-bold text-white">{segment.title}</h3>
                <p className="mt-3 leading-7 text-[#A1A1AA]">{segment.description}</p>
                <div className="mt-4 text-sm font-medium text-[#9B5CF6]">{segment.examples}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Our Core Values</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">The principles that guide everything we do.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="dark-card text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10">
                  <value.icon className="h-8 w-8 text-[#9B5CF6]" />
                </div>
                <h3 className="text-xl font-bold text-white">{value.title}</h3>
                <p className="mt-3 leading-7 text-[#A1A1AA]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Meet Our Team</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">Talented professionals dedicated to your success.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="dark-card text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10">
                  <member.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="mt-1 font-medium text-[#9B5CF6]">{member.role}</p>
                <p className="mt-3 leading-7 text-[#A1A1AA]">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Our Journey</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">Growing together with our clients, year after year.</p>
          </div>

          <div className="space-y-6">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="grid grid-cols-[88px_1fr] gap-5">
                <div className="text-right text-2xl font-bold text-[#9B5CF6]">{milestone.year}</div>
                <div className="relative rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-5">
                  <span className="absolute -left-[30px] top-6 h-3 w-3 rounded-full bg-[#9B5CF6]" />
                  {index < milestones.length - 1 && <span className="absolute -left-[25px] top-10 h-[calc(100%+24px)] w-px bg-[#2A2A2A]" />}
                  <h3 className="text-xl font-bold text-white">{milestone.event}</h3>
                  <p className="mt-2 text-[#A1A1AA]">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] rounded-2xl border border-[#7C3AED]/40 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.26),#0A0A0A_48%,#000_100%)] px-6 py-16 text-center shadow-[0_0_60px_rgba(124,58,237,0.25)]">
          <h2 className="text-4xl font-bold tracking-[-0.02em]">Let's Build Something Great Together</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#A1A1AA]">
            Join 50+ businesses that trust us with their digital transformation.
          </p>
          <a href="/contact" className="btn-glow mt-8 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-black">
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
