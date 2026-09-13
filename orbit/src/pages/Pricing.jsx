import { Check, X, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Pricing = () => {
  const packages = [
    {
      name: 'Starter',
      tagline: 'Perfect for small businesses',
      price: 'LKR 75,000',
      priceDetail: 'One-time payment',
      popular: false,
      description: 'Get your business online with a professional website',
      features: [
        'Up to 5 pages website',
        'Responsive design (Mobile, Tablet, Desktop)',
        'Contact form',
        'Google Maps integration',
        'Social media links',
        'Basic SEO setup',
        'Free domain for 1 year',
        'Free hosting for 1 year',
        '1 month free support',
        'Training & handover',
      ],
      notIncluded: ['E-commerce functionality', 'Custom features', 'Content writing', 'Digital marketing'],
      cta: 'Get Started',
    },
    {
      name: 'Business',
      tagline: 'Most popular for growing businesses',
      price: 'LKR 150,000',
      priceDetail: 'One-time payment',
      popular: true,
      description: 'Everything you need to succeed online',
      features: [
        'Up to 10 pages website',
        'Custom design & branding',
        'Advanced contact forms',
        'Live chat integration',
        'Blog/News section',
        'Photo gallery',
        'Advanced SEO optimization',
        'Google Analytics setup',
        'Free domain for 1 year',
        'Free hosting for 1 year',
        '3 months free support',
        'Content migration',
        'Speed optimization',
        'Security certificate (SSL)',
      ],
      notIncluded: ['E-commerce (available as add-on)', 'Mobile app'],
      cta: 'Most Popular',
    },
    {
      name: 'Growth',
      tagline: 'For businesses ready to scale',
      price: 'LKR 250,000',
      priceDetail: 'One-time payment',
      popular: false,
      description: 'Complete digital solution with everything',
      features: [
        'Unlimited pages',
        'Custom web application',
        'E-commerce functionality',
        'Payment gateway integration',
        'Inventory management',
        'User account system',
        'Admin dashboard',
        'Email marketing integration',
        'Advanced analytics',
        'Custom features & integrations',
        'Free domain for 1 year',
        'Premium hosting for 1 year',
        '6 months free support',
        'Priority support',
        'Monthly performance reports',
      ],
      notIncluded: [],
      cta: 'Get Premium',
    },
  ];

  const addOns = [
    { name: 'E-commerce (Product Catalog)', price: 'LKR 50,000', description: 'Up to 50 products' },
    { name: 'Payment Gateway Integration', price: 'LKR 25,000', description: 'Card/Online payments' },
    { name: 'Custom Software Module', price: 'From LKR 75,000', description: 'Tailored functionality' },
    { name: 'Mobile App (iOS/Android)', price: 'From LKR 200,000', description: 'Native or hybrid' },
    { name: 'Digital Marketing Package', price: 'LKR 30,000/month', description: 'Social media & ads' },
    { name: 'SEO Package', price: 'LKR 25,000/month', description: 'Ranking optimization' },
    { name: 'Content Writing', price: 'LKR 5,000/page', description: 'Professional copywriting' },
    { name: 'Extended Support', price: 'LKR 15,000/month', description: 'Priority support' },
  ];

  const faqs = [
    {
      question: "What's included in the support?",
      answer: 'Support includes bug fixes, minor content updates, security monitoring, backup management, and technical assistance via phone/email/WhatsApp.',
    },
    {
      question: 'Do I need to pay for hosting and domain separately?',
      answer: 'No! All packages include free domain registration and hosting for the first year. After that, annual renewal costs approximately LKR 15,000-20,000.',
    },
    {
      question: 'Can I upgrade my package later?',
      answer: "Absolutely! You can upgrade anytime. We'll credit your initial payment towards the higher package.",
    },
    {
      question: 'What if I need custom features?',
      answer: "We specialize in custom development! Contact us to discuss your requirements and we'll provide a custom quote.",
    },
    {
      question: 'How long does it take to build my website?',
      answer: 'Starter: 1-2 weeks, Business: 2-4 weeks, Growth: 4-8 weeks. Timeline depends on content availability and feedback cycles.',
    },
    {
      question: 'Do you provide content or do I need to?',
      answer: 'You provide the content (text, images). We can help write content as an add-on service at LKR 5,000 per page.',
    },
    {
      question: 'Is there a money-back guarantee?',
      answer: "Yes! If you're not satisfied within the first 2 weeks after project kickoff, we'll refund 50% of your payment.",
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept bank transfers, credit/debit cards, and payment in installments (50% upfront, 50% before launch).',
    },
  ];

  const comparisonRows = [
    { feature: 'Pages', starter: 'Up to 5', business: 'Up to 10', growth: 'Unlimited' },
    { feature: 'Responsive Design', starter: true, business: true, growth: true },
    { feature: 'SEO Setup', starter: 'Basic', business: 'Advanced', growth: 'Advanced' },
    { feature: 'Contact Forms', starter: 'Basic', business: 'Advanced', growth: 'Advanced' },
    { feature: 'Blog/News', starter: false, business: true, growth: true },
    { feature: 'E-commerce', starter: false, business: 'Add-on', growth: true },
    { feature: 'Custom Features', starter: false, business: false, growth: true },
    { feature: 'Admin Dashboard', starter: false, business: false, growth: true },
    { feature: 'Free Support', starter: '1 month', business: '3 months', growth: '6 months' },
    { feature: 'Priority Support', starter: false, business: false, growth: true },
  ];

  const renderValue = (value) => {
    if (typeof value !== 'boolean') return value;
    return value ? <Check className="mx-auto h-5 w-5 text-[#9B5CF6]" /> : <X className="mx-auto h-5 w-5 text-[#52525B]" />;
  };

  const pricingSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.orbitsolution.site/" },
        { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://www.orbitsolution.site/pricing" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Orbit Solution Website Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Starter Package",
          "price": "75000",
          "priceCurrency": "LKR",
          "description": "5-page professional responsive website with 1 year free domain & hosting."
        },
        {
          "@type": "Offer",
          "name": "Business Package",
          "price": "150000",
          "priceCurrency": "LKR",
          "description": "10-page custom website with live chat, speed optimization, and advanced SEO."
        },
        {
          "@type": "Offer",
          "name": "Growth Package",
          "price": "250000",
          "priceCurrency": "LKR",
          "description": "Custom web application or e-commerce platform with 6 months priority support."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Web Development Pricing Sri Lanka | Orbit Solution"
        description="Affordable web development and custom software pricing in Sri Lanka. Packages from LKR 75,000 with 1 year free domain, hosting, and support included."
        canonical="https://www.orbitsolution.site/pricing"
        schema={pricingSchema}
      />
      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="relative mx-auto max-w-[1200px] text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Pricing
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            Web Development Pricing in Sri Lanka
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#A1A1AA]">
            No hidden fees. No surprises. Choose the package that fits your business needs.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-5 py-3 text-sm text-white">
            <Zap className="h-5 w-5 text-[#9B5CF6]" />
            <span className="font-medium">Special Offer: 10% off for startups founded within the last year!</span>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-5 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article key={pkg.name} className={`dark-card relative overflow-hidden ${pkg.popular ? 'border-[#7C3AED] shadow-[0_0_60px_rgba(124,58,237,0.22)]' : ''}`}>
                {pkg.popular && (
                  <div className="-mx-6 -mt-6 mb-6 bg-[#7C3AED] py-2 text-center text-sm font-bold text-white">MOST POPULAR</div>
                )}

                <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                <p className="mt-2 text-[#A1A1AA]">{pkg.tagline}</p>

                <div className="my-7">
                  <div className="text-4xl font-bold text-white">{pkg.price}</div>
                  <div className="mt-1 text-sm text-[#A1A1AA]">{pkg.priceDetail}</div>
                </div>

                <p className="mb-6 leading-7 text-[#A1A1AA]">{pkg.description}</p>

                <Link to="/contact" className={`mb-7 block rounded-full px-6 py-3 text-center font-semibold transition ${pkg.popular ? 'btn-glow bg-white text-black' : 'btn-ghost-fill border border-[#2A2A2A] text-white'}`}>
                  {pkg.cta}
                </Link>

                <div className="space-y-3">
                  <div className="font-semibold text-white">What's included:</div>
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 flex-none text-[#9B5CF6]" />
                      <span className="text-sm leading-6 text-[#A1A1AA]">{feature}</span>
                    </div>
                  ))}

                  {pkg.notIncluded.length > 0 && (
                    <>
                      <div className="pt-3 font-semibold text-white">Not included:</div>
                      {pkg.notIncluded.map((feature) => (
                        <div key={feature} className="flex items-start gap-3">
                          <X className="mt-0.5 h-5 w-5 flex-none text-[#52525B]" />
                          <span className="text-sm leading-6 text-[#A1A1AA]">{feature}</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="mb-4 text-[#A1A1AA]">Need a custom solution?</p>
            <Link to="/contact" className="btn-ghost-fill inline-flex rounded-full border border-[#2A2A2A] px-7 py-3.5 font-semibold text-white">
              Request Custom Quote
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Optional Add-Ons</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">Enhance your package with additional services</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addon) => (
              <div key={addon.name} className="dark-card">
                <h3 className="font-bold text-white">{addon.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">{addon.description}</p>
                <div className="mt-4 text-lg font-bold text-[#9B5CF6]">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Compare Packages</h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A]">
            <table className="w-full min-w-[720px]">
              <thead className="bg-[#111111]">
                <tr>
                  {['Feature', 'Starter', 'Business', 'Growth'].map((heading) => (
                    <th key={heading} className="px-6 py-4 text-left font-semibold text-white last:text-center [&:nth-child(n+2)]:text-center">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F]">
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-medium text-white">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-[#A1A1AA]">{renderValue(row.starter)}</td>
                    <td className="bg-[#7C3AED]/5 px-6 py-4 text-center text-[#A1A1AA]">{renderValue(row.business)}</td>
                    <td className="px-6 py-4 text-center text-[#A1A1AA]">{renderValue(row.growth)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">Everything you need to know about our pricing</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-white">
                  {faq.question}
                  <span className="text-[#9B5CF6] transition group-open:rotate-180">▼</span>
                </summary>
                <p className="mt-4 leading-7 text-[#A1A1AA]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] rounded-2xl border border-[#7C3AED]/40 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.26),#0A0A0A_48%,#000_100%)] px-6 py-16 text-center shadow-[0_0_60px_rgba(124,58,237,0.25)]">
          <h2 className="text-4xl font-bold tracking-[-0.02em]">Ready to Transform Your Business?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#A1A1AA]">
            Get started today with a free consultation and quote.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-glow rounded-full bg-white px-7 py-3.5 font-semibold text-black">
              Get Free Quote
            </Link>
            <a href="https://wa.me/94771234567" className="btn-ghost-fill rounded-full border border-[#2A2A2A] px-7 py-3.5 font-semibold text-white">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
