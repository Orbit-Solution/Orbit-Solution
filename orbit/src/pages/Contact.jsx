import SEO from '../components/SEO';
import AnimatedGradientBackground from '../components/ui/animated-gradient-background';
import ContactWithGlobe from '../components/ui/contact-with-globe';

const Contact = () => {
  const quickAnswers = [
    {
      q: 'How quickly can you start?',
      a: 'We can typically kick off within 1 to 2 weeks after initial proposal alignment and scoping.',
    },
    {
      q: 'Do you offer milestone payment plans?',
      a: 'Yes! We work on transparent 50% upfront and 50% on final launch terms, with clear tax invoicing for your selected location.',
    },
    {
      q: 'Can we meet in person?',
      a: 'Absolutely! We welcome in-person meetings by appointment in Perth or Mount Lavinia, as well as virtual meetings via Google Meet / Zoom.',
    },
    {
      q: 'What if I need rush delivery?',
      a: 'Express sprints are available for time-sensitive launches with prioritized engineering resource allocation.',
    },
  ];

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
        "telephone": "+94 72 985 5168",
        "email": "info@orbitsolution.site",
        "address": [
          {
            "@type": "PostalAddress",
            "addressLocality": "Perth",
            "addressRegion": "WA",
            "addressCountry": "AU"
          },
          {
            "@type": "PostalAddress",
            "streetAddress": "69/10 St. Mary's Road",
            "addressLocality": "Mount Lavinia",
            "addressCountry": "LK"
          }
        ],
        "contactPoint": [
          { "@type": "ContactPoint", "telephone": "+61 402 588 926", "contactType": "customer service", "email": "info@orbitsolution.site" },
          { "@type": "ContactPoint", "telephone": "+94 72 985 5168", "contactType": "customer service", "email": "info@orbitsolution.site" }
        ]
      }
    }
  ];

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Contact Orbit Solution | Web Development & AI Automation"
        description="Contact Orbit Solution in Australia or Sri Lanka for website engineering, AI automation, or custom software development. Fast response within 2 hours."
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

      {/* ── Interactive Contact With Globe Section ──────────── */}
      <ContactWithGlobe />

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

      {/* Office Location */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Our Locations</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Australia & Sri Lanka</h2>
            <p className="mt-3 text-sm text-zinc-400">Meet us by appointment in Perth or Mount Lavinia, or connect with us online.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <article className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#090d16]">
              <div className="border-b border-white/[0.08] px-5 py-4">
                <h3 className="font-bold text-white">Perth, Western Australia</h3>
                <p className="mt-1 text-xs text-zinc-400">Australian operations</p>
              </div>
              <div className="h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217242.0624535312!2d115.68134704021287!3d-31.954652870198888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32966cdb47733d%3A0x304f0b535df55d0!2sPerth%20WA%2C%20Australia!5e0!3m2!1sen!2sau!4v1710000000000!5m2!1sen!2sau"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Orbit Solution Perth Location"
                />
              </div>
            </article>

            <article className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#090d16]">
              <div className="border-b border-white/[0.08] px-5 py-4">
                <h3 className="font-bold text-white">Mount Lavinia, Sri Lanka</h3>
                <p className="mt-1 text-xs text-zinc-400">69/10 St. Mary&apos;s Road &bull; +94 72 985 5168</p>
              </div>
              <div className="h-80">
                <iframe
                  src="https://www.google.com/maps?q=Orbit%20Solution%2C%2069%2F10%20St.%20Mary%27s%20Road%2C%20Mount%20Lavinia%2C%20Sri%20Lanka&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Orbit Solution Mount Lavinia Location"
                />
              </div>
            </article>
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
