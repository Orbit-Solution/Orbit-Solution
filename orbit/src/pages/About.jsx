import { Target, Eye, Heart, Users, Award, Zap, Shield, TrendingUp } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Trustworthy',
      description: 'We build long-term relationships based on honesty and transparency.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We stay ahead with the latest technologies and industry best practices.'
    },
    {
      icon: Heart,
      title: 'Client-First',
      description: 'Your success is our mission. We go above and beyond for every client.'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'We deliver excellence in every project, no matter the size.'
    }
  ];

  const team = [
    {
      name: 'Development Team',
      role: 'Expert Developers',
      description: 'Full-stack developers skilled in modern web and mobile technologies.',
      icon: Users
    },
    {
      name: 'Design Team',
      role: 'Creative Designers',
      description: 'UI/UX specialists creating beautiful, user-friendly interfaces.',
      icon: Target
    },
    {
      name: 'Marketing Team',
      role: 'Digital Marketers',
      description: 'Growth experts driving results through strategic campaigns.',
      icon: TrendingUp
    }
  ];

  const milestones = [
    { year: '2019', event: 'Company Founded', description: 'Started with a vision to help SMBs succeed online' },
    { year: '2020', event: '25+ Projects', description: 'Delivered successful solutions across industries' },
    { year: '2021', event: 'Team Expansion', description: 'Grew our team of talented professionals' },
    { year: '2022', event: '50+ Happy Clients', description: 'Serving businesses across Sri Lanka' },
    { year: '2023', event: 'New Services', description: 'Expanded to mobile apps and AI solutions' },
    { year: '2024', event: '100+ Projects', description: 'Milestone achievement in client satisfaction' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white py-20">
        <div className="section-container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Orbit Solution
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Empowering small and medium businesses with affordable, 
            innovative digital solutions since 2019.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-primary-50 to-cyan-50 rounded-2xl p-8 md:p-12">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To make professional digital solutions accessible and affordable for every 
                small and medium business in Sri Lanka. We believe every business deserves 
                a strong online presence and the tools to compete in the digital age.
              </p>
            </div>

            <div className="bg-gradient-to-br from-accent-50 to-orange-50 rounded-2xl p-8 md:p-12">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be Sri Lanka's most trusted digital solutions partner, recognized for 
                delivering exceptional value, innovative solutions, and outstanding customer 
                service. We aim to help 1000+ businesses transform digitally by 2030.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Orbit Solution Exists
              </h2>
              <p className="text-lg text-gray-600">
                We saw a gap in the market and decided to bridge it.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  Many small and medium businesses in Sri Lanka struggle to establish a 
                  professional online presence. High costs, technical complexity, and lack 
                  of reliable support prevent them from leveraging digital opportunities.
                </p>
                <p className="text-lg">
                  <strong className="text-primary-600">We founded Orbit Solution to change this.</strong> 
                  {' '}We combine technical expertise with business understanding to create 
                  solutions that are not just functional, but truly valuable for growing businesses.
                </p>
                <p className="text-lg">
                  Our team consists of experienced developers, designers, and marketers who 
                  are passionate about helping businesses succeed. We don't just build websites 
                  or apps - we create digital growth engines that help our clients achieve their goals.
                </p>
                <div className="bg-primary-50 border-l-4 border-primary-600 p-6 mt-8">
                  <p className="text-lg font-semibold text-primary-800">
                    "Every business deserves access to professional digital solutions that 
                    drive real results. That's why we're here."
                  </p>
                  <p className="text-sm text-gray-600 mt-2">- Orbit Solution Team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who We Help
            </h2>
            <p className="text-lg text-gray-600">
              We work with businesses of all sizes and industries across Sri Lanka.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: 'Small Businesses', 
                description: 'Local shops, restaurants, salons, and service providers looking to grow their customer base online.',
                examples: 'Retail, Food & Beverage, Beauty, Services'
              },
              { 
                title: 'Medium Enterprises', 
                description: 'Established companies needing custom software, better systems, or digital transformation.',
                examples: 'Manufacturing, Trading, Healthcare, Education'
              },
              { 
                title: 'Startups', 
                description: 'New ventures needing MVP development, branding, and go-to-market digital strategies.',
                examples: 'Tech Startups, E-commerce, SaaS, Apps'
              },
              { 
                title: 'Professional Services', 
                description: 'Consultants, lawyers, accountants, and agencies requiring professional websites.',
                examples: 'Legal, Financial, Consulting, Creative'
              },
              { 
                title: 'E-commerce Businesses', 
                description: 'Online stores needing robust platforms, inventory systems, and digital marketing.',
                examples: 'Fashion, Electronics, Groceries, Handmade'
              },
              { 
                title: 'Non-Profits & NGOs', 
                description: 'Organizations needing affordable websites and donation management systems.',
                examples: 'Charities, Foundations, Community Groups'
              }
            ].map((segment, index) => (
              <div key={index} className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{segment.title}</h3>
                <p className="text-gray-600 mb-3">{segment.description}</p>
                <div className="text-sm text-primary-600 font-medium">
                  {segment.examples}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-200">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20">
                  <value.icon className="w-10 h-10 text-accent-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-200">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600">
              Talented professionals dedicated to your success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <member.icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey/Timeline */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600">
              Growing together with our clients, year after year.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-24 text-right pr-8">
                    <div className="text-2xl font-bold text-primary-600">{milestone.year}</div>
                  </div>
                  <div className="relative flex-shrink-0">
                    <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                    {index < milestones.length - 1 && (
                      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-16 bg-primary-200"></div>
                    )}
                  </div>
                  <div className="pl-8 pb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{milestone.event}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-cyan-500">
        <div className="section-container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Build Something Great Together
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Join 50+ businesses that trust us with their digital transformation.
          </p>
          <a href="/contact" className="btn-secondary bg-white text-primary-700 hover:bg-gray-100">
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
