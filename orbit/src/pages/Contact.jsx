import { useState } from 'react';
import { CheckCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import SEO from '../components/SEO';
import AnimatedGradientBackground from '../components/ui/animated-gradient-background';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        message: '',
      });
    }, 3000);
  };

  const services = [
    'Website Development',
    'Custom Software',
    'Mobile App Development',
    'Digital Marketing',
    'SEO & Optimization',
    'Support & Maintenance',
    'Other / Not Sure',
  ];

  const budgets = [
    'Under $2,500 AUD',
    '$2,500 – $5,000 AUD',
    '$5,000 – $10,000 AUD',
    '$10,000 – $25,000 AUD',
    '$25,000+ AUD',
    'Not decided yet',
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+61 2 8000 9410',
      link: 'tel:+61280009410',
      description: 'Mon-Fri 9am to 6pm AEST / AEDT',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@orbitsolution.site',
      link: 'mailto:info@orbitsolution.site',
      description: 'We reply within 2 hours',
    },
    {
      icon: MapPin,
      title: 'Office',
      details: 'Level 14, 175 Pitt Street, Sydney NSW 2000, Australia',
      link: 'https://maps.google.com/?q=175+Pitt+Street+Sydney+NSW+2000',
      description: 'Visit by appointment',
    },
  ];

  const quickAnswers = [
    {
      q: 'How quickly can you start?',
      a: 'We can typically kick off within 1 to 2 weeks after initial proposal alignment and scoping.',
    },
    {
      q: 'Do you offer milestone payment plans?',
      a: 'Yes! We work on transparent 50% upfront and 50% on final launch terms, with tax invoices compliant with Australian GST.',
    },
    {
      q: 'Can we meet in person?',
      a: 'Absolutely! We welcome in-person meetings by appointment in Sydney, or virtual meetings via Google Meet / Zoom across Australia.',
    },
    {
      q: 'What if I need rush delivery?',
      a: 'Express sprints are available for time-sensitive launches with prioritized engineering resource allocation.',
    },
  ];

  const inputClass =
    'w-full rounded-lg border border-white/[0.1] bg-[#080b13] px-4 py-3 text-white text-sm outline-none transition placeholder:text-zinc-500 focus:border-white/[0.3] focus:ring-1 focus:ring-white/[0.1]';
  const labelClass = 'mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300';

  const contactSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.orbitsolution.site/" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.orbitsolution.site/contact" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Orbit Solution",
      "url": "https://www.orbitsolution.site/contact",
      "description": "Get in touch with Orbit Solution for a free consultation or digital project quote.",
      "mainEntity": {
        "@type": "LocalBusiness",
        "name": "Orbit Solution",
        "telephone": "+61 2 8000 9410",
        "email": "info@orbitsolution.site",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Level 14, 175 Pitt Street",
          "addressLocality": "Sydney",
          "addressRegion": "NSW",
          "postalCode": "2000",
          "addressCountry": "AU"
        }
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Contact Orbit Solution | Web Development & AI Automation Australia"
        description="Contact Orbit Solution for high-converting website engineering, AI automation, or custom software development in Australia. Fast response within 2 hours."
        canonical="https://www.orbitsolution.site/contact"
        schema={contactSchema}
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28 overflow-hidden">
        <AnimatedGradientBackground
          startingGap={115}
          Breathing={true}
          animationSpeed={0.015}
          breathingRange={7}
          gradientColors={[
            "#05070f",
            "#1e1b4b",
            "#1d4ed8",
            "#4f46e5",
            "#0284c7",
            "#05070f",
            "#05070f",
          ]}
          gradientStops={[30, 48, 62, 74, 86, 94, 100]}
          containerClassName="opacity-65"
        />

        <div className="section-container relative z-10 text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Direct Consultation
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Let&apos;s Build Your Next Digital System
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Schedule a free 30-minute consultation or submit your specifications. We typically respond within 2 to 4 hours during business days.
          </p>
        </div>
      </section>

      {/* Contact Main Grid */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="dark-card p-6 md:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Project Inquiry &amp; Estimate</h2>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400">Provide details on your project and we&apos;ll prepare an actionable proposal.</p>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
                  <CheckCircle className="mx-auto mb-4 h-12 w-12 text-emerald-400" />
                  <h3 className="text-xl font-bold text-white">Inquiry Received!</h3>
                  <p className="mt-2 text-xs text-zinc-300">Our engineering lead will review your requirements and reach out within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full Name *</label>
                      <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className={inputClass} placeholder="Alex Morgan" />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>Work Email *</label>
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} placeholder="alex@company.com.au" />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone / WhatsApp *</label>
                      <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} className={inputClass} placeholder="+61 400 123 456" />
                    </div>

                    <div>
                      <label htmlFor="company" className={labelClass}>Company / Brand Name</label>
                      <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass} placeholder="Your Organization" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className={labelClass}>Core Requirement *</label>
                    <select id="service" name="service" required value={formData.service} onChange={handleChange} className={inputClass}>
                      <option value="">Select a service category...</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className={labelClass}>Estimated Project Budget</label>
                    <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={inputClass}>
                      <option value="">Select budget range...</option>
                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>{budget}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Project Scope &amp; Deliverables *</label>
                    <textarea id="message" name="message" required rows="5" value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Describe your current bottleneck, target launch date, or specific platform needs..." />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Submit Project Inquiry
                  </button>

                  <p className="text-center text-xs text-zinc-500">
                    We maintain strict confidentiality. Your information will never be shared.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {contactInfo.map((info) => (
              <a key={info.title} href={info.link} className="dark-card block p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-white">
                    <info.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm">{info.title}</h3>
                    <p className="mt-1 font-medium text-white text-sm">{info.details}</p>
                    <p className="mt-1 text-xs text-zinc-400">{info.description}</p>
                  </div>
                </div>
              </a>
            ))}

            <div className="dark-card p-6 border-white/[0.14] bg-[#0c101a]">
              <h3 className="text-base font-bold text-white">Need an Immediate Response?</h3>
              <p className="mt-2 text-xs text-zinc-400">Speak directly with our Sydney solutions engineering team.</p>
              <a
                href="tel:+61280009410"
                className="btn-secondary mt-5 w-full text-center"
              >
                Call +61 2 8000 9410
              </a>
            </div>

            <div className="dark-card p-6">
              <h3 className="font-bold text-white text-sm">Operating Hours</h3>
              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Monday — Friday</span>
                  <span className="font-medium text-white">9:00 AM — 6:00 PM (AEST / AEDT)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Saturday</span>
                  <span className="font-medium text-white">10:00 AM — 2:00 PM (AEST / AEDT)</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Sunday</span>
                  <span className="font-medium text-zinc-500">Closed</span>
                </div>
              </div>
              <div className="mt-4 border-t border-white/[0.06] pt-3">
                <p className="text-[11px] text-zinc-400">24/7 emergency incident coverage active for all SLA retainer clients.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Calendar Widget */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Book A Video Consultation</span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">Schedule a Direct Strategy Call</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[#c4c4c4]">Select a time slot on our calendar to discuss your architecture and requirements live.</p>
          </div>

          <div className="mx-auto flex max-w-[560px] justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#090d16] p-4 sm:p-6">
            <iframe
              src="https://calendar.zoho.com/eventreqForm/zz08011230f02ad221a0c487cdf7fbe73c78ca8880eef70d07a1eba83dc562cdfe7a6bfe5f849d21f1446638793cf936b488397621?theme=0&l=en&tz=Asia%2FColombo"
              title="Book an appointment with Orbit Solution"
              frameBorder="0"
              scrolling="no"
              marginWidth="0"
              marginHeight="0"
              height="350"
              width="432"
              allowTransparency="true"
              className="max-w-full"
            />
          </div>
        </div>
      </section>

      {/* Office Map */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Physical Presence</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Our Sydney Operations Hub</h2>
            <p className="mt-3 text-sm text-zinc-400">Level 14, 175 Pitt Street, Sydney NSW 2000, Australia</p>
          </div>

          <div className="h-96 overflow-hidden rounded-xl border border-white/[0.08] bg-[#090d16]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.637207604627!2d151.20641047648585!3d-33.86938997322678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae403487c8a3%3A0x6b40212ff95f36e4!2s175%20Pitt%20St%2C%20Sydney%20NSW%202000%2C%20Australia!5e0!3m2!1sen!2sau!4v1710000000000!5m2!1sen!2sau"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Orbit Solution Sydney Office Location"
            />
          </div>
        </div>
      </section>

      {/* Quick Answers */}
      <section className="section-padding bg-[#070a12]">
        <div className="section-container">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Rapid FAQ</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Common Engagement Questions</h2>
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {quickAnswers.map((faq) => (
              <div key={faq.q} className="dark-card p-6">
                <h3 className="font-bold text-white text-base">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#c4c4c4]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
