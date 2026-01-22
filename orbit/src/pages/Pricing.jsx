import { Check, X, Star, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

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
      notIncluded: [
        'E-commerce functionality',
        'Custom features',
        'Content writing',
        'Digital marketing',
      ],
      cta: 'Get Started',
      color: 'primary'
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
      notIncluded: [
        'E-commerce (available as add-on)',
        'Mobile app',
      ],
      cta: 'Most Popular',
      color: 'accent'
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
      color: 'cyan'
    }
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
      question: 'What\'s included in the support?',
      answer: 'Support includes bug fixes, minor content updates, security monitoring, backup management, and technical assistance via phone/email/WhatsApp.'
    },
    {
      question: 'Do I need to pay for hosting and domain separately?',
      answer: 'No! All packages include free domain registration and hosting for the first year. After that, annual renewal costs approximately LKR 15,000-20,000.'
    },
    {
      question: 'Can I upgrade my package later?',
      answer: 'Absolutely! You can upgrade anytime. We\'ll credit your initial payment towards the higher package.'
    },
    {
      question: 'What if I need custom features?',
      answer: 'We specialize in custom development! Contact us to discuss your requirements and we\'ll provide a custom quote.'
    },
    {
      question: 'How long does it take to build my website?',
      answer: 'Starter: 1-2 weeks, Business: 2-4 weeks, Growth: 4-8 weeks. Timeline depends on content availability and feedback cycles.'
    },
    {
      question: 'Do you provide content or do I need to?',
      answer: 'You provide the content (text, images). We can help write content as an add-on service at LKR 5,000 per page.'
    },
    {
      question: 'Is there a money-back guarantee?',
      answer: 'Yes! If you\'re not satisfied within the first 2 weeks after project kickoff, we\'ll refund 50% of your payment.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept bank transfers, credit/debit cards, and payment in installments (50% upfront, 50% before launch).'
    }
  ];

  const colorClasses = {
    primary: 'from-primary-600 to-primary-700',
    accent: 'from-accent-500 to-orange-600',
    cyan: 'from-cyan-500 to-blue-600'
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white py-20">
        <div className="section-container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
            No hidden fees. No surprises. Choose the package that fits your business needs.
          </p>
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full">
            <Zap className="w-5 h-5 text-accent-400" />
            <span className="font-medium">Special Offer: 10% off for startups founded within the last year!</span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="grid lg:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-xl overflow-hidden ${
                  pkg.popular ? 'ring-4 ring-accent-500 scale-105 relative' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="bg-gradient-to-r from-accent-500 to-orange-600 text-white text-center py-2 font-bold text-sm">
                    ⭐ MOST POPULAR
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-6">{pkg.tagline}</p>
                  
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-gray-900 mb-1">{pkg.price}</div>
                    <div className="text-sm text-gray-600">{pkg.priceDetail}</div>
                  </div>
                  
                  <p className="text-gray-700 mb-6">{pkg.description}</p>
                  
                  <Link
                    to="/contact"
                    className={`block w-full text-center py-3 px-6 rounded-lg font-medium transition-all mb-6 ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-accent-500 to-orange-600 text-white hover:shadow-xl'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                    }`}
                  >
                    {pkg.cta}
                  </Link>
                  
                  <div className="space-y-3">
                    <div className="font-semibold text-gray-900 mb-3">What's included:</div>
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                    
                    {pkg.notIncluded.length > 0 && (
                      <>
                        <div className="font-semibold text-gray-900 mt-4 mb-3">Not included:</div>
                        {pkg.notIncluded.map((feature, idx) => (
                          <div key={idx} className="flex items-start">
                            <X className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-500">{feature}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need a custom solution?</p>
            <Link to="/contact" className="btn-outline">
              Request Custom Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Optional Add-Ons
            </h2>
            <p className="text-lg text-gray-600">
              Enhance your package with additional services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {addOns.map((addon, index) => (
              <div key={index} className="card">
                <h3 className="font-bold text-gray-900 mb-2">{addon.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{addon.description}</p>
                <div className="text-lg font-bold text-primary-600">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Compare Packages
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-gray-900">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900">Starter</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900 bg-accent-50">Business</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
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
                ].map((row, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-gray-900 font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-gray-700">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : row.starter}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700 bg-accent-50">
                      {typeof row.business === 'boolean' ? (
                        row.business ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : row.business}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700">
                      {typeof row.growth === 'boolean' ? (
                        row.growth ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-gray-300 mx-auto" />
                      ) : row.growth}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about our pricing
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <details key={index} className="bg-gray-50 rounded-lg p-6 group">
                <summary className="font-semibold text-gray-900 cursor-pointer list-none flex justify-between items-center">
                  {faq.question}
                  <span className="text-primary-600 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-600 mt-4">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-cyan-500">
        <div className="section-container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Get started today with a free consultation and quote.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-secondary bg-white text-primary-700 hover:bg-gray-100">
              Get Free Quote
            </Link>
            <a 
              href="https://wa.me/94771234567" 
              className="px-6 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary-700 transition-all inline-flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
