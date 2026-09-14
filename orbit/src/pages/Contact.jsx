import { useState } from 'react';
import { CheckCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import SEO from '../components/SEO';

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
    'Under LKR 50,000',
    'LKR 50,000 - 100,000',
    'LKR 100,000 - 200,000',
    'LKR 200,000 - 500,000',
    'Above LKR 500,000',
    'Not decided yet',
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+94 76 772 6096',
      link: 'tel:+94729855168',
      description: 'Mon-Fri 9am to 6pm',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@orbitsolution.site',
      link: 'mailto:info@orbitsolution.site',
      description: 'We reply within 24 hours',
    },
    {
      icon: MapPin,
      title: 'Office',
      details: 'Orbit Solutions, Angulana Station Road, Laxapathiya, Sri Lanka',
      link: '#',
      description: 'Visit by appointment only',
    },
  ];

  const quickAnswers = [
    {
      q: 'How quickly can you start?',
      a: 'We can typically start within 1-2 weeks after contract signing and initial payment.',
    },
    {
      q: 'Do you offer payment plans?',
      a: 'Yes! We accept 50% upfront and 50% before launch for most projects.',
    },
    {
      q: 'Can we meet in person?',
      a: 'Absolutely! We welcome office visits by appointment in Colombo.',
    },
    {
      q: 'What if I need rush delivery?',
      a: 'Rush delivery is available for an additional 25% fee with 50% faster timeline.',
    },
  ];

  const inputClass =
    'w-full rounded-2xl border border-[#2A2A2A] bg-black px-4 py-3 text-white outline-none transition placeholder:text-[#52525B] focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20';
  const labelClass = 'mb-2 block text-sm font-medium text-[#A1A1AA]';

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
        "telephone": "+94 76 772 6096",
        "email": "info@orbitsolution.site",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Angulana Station Road, Laxapathiya",
          "addressLocality": "Moratuwa / Colombo",
          "addressRegion": "Western Province",
          "postalCode": "10400",
          "addressCountry": "LK"
        }
      }
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Contact Orbit Solution | Web Development Sri Lanka"
        description="Contact Orbit Solution for high-converting website design, AI automation, or custom software development. Fast response within 2 business hours."
        canonical="https://www.orbitsolution.site/contact"
        schema={contactSchema}
      />
      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="relative mx-auto max-w-[1200px] text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Contact
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            Start Your Sri Lankan Digital Project
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#A1A1AA]">
            Get a free consultation and quote. We typically respond within 2 hours during business hours.
          </p>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-6 shadow-[0_0_60px_rgba(124,58,237,0.14)] md:p-10">
              <h2 className="text-3xl font-bold text-white">Get a Free Quote</h2>
              <p className="mt-2 text-[#A1A1AA]">Fill out the form below and we'll get back to you with a customized proposal.</p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-8 text-center animate-scale-in">
                  <CheckCircle className="mx-auto mb-4 h-16 w-16 text-[#9B5CF6]" />
                  <h3 className="text-2xl font-bold text-white">Thank You!</h3>
                  <p className="mt-2 text-[#A1A1AA]">We've received your message and will get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full Name *</label>
                      <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className={inputClass} placeholder="John Doe" />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>Email Address *</label>
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} placeholder="john@example.com" />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                      <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} className={inputClass} placeholder="+94 77 123 4567" />
                    </div>

                    <div>
                      <label htmlFor="company" className={labelClass}>Company Name</label>
                      <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClass} placeholder="Your Company" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className={labelClass}>Service Interested In *</label>
                    <select id="service" name="service" required value={formData.service} onChange={handleChange} className={inputClass}>
                      <option value="">Select a service...</option>
                      {services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="budget" className={labelClass}>Estimated Budget</label>
                    <select id="budget" name="budget" value={formData.budget} onChange={handleChange} className={inputClass}>
                      <option value="">Select budget range...</option>
                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>{budget}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Project Details *</label>
                    <textarea id="message" name="message" required rows="5" value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Tell us about your project, goals, timeline, and any specific requirements..." />
                  </div>

                  <button type="submit" className="btn-glow flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 font-semibold text-black">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </button>

                  <p className="text-center text-sm text-[#52525B]">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-5">
            {contactInfo.map((info) => (
              <a key={info.title} href={info.link} className="dark-card block">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10">
                    <info.icon className="h-6 w-6 text-[#9B5CF6]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{info.title}</h3>
                    <p className="mt-1 font-medium text-[#9B5CF6]">{info.details}</p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">{info.description}</p>
                  </div>
                </div>
              </a>
            ))}

            <div className="rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-6 shadow-[0_0_40px_rgba(124,58,237,0.18)]">
              <h3 className="text-xl font-bold text-white">Need Quick Help?</h3>
              <p className="mt-2 text-[#A1A1AA]">Chat with us on WhatsApp for instant support.</p>
              <a href="https://wa.me/94729855168" target="_blank" rel="noopener noreferrer" className="btn-glow mt-5 flex w-full items-center justify-center rounded-full bg-white px-5 py-3 font-semibold text-black">
                Chat on WhatsApp
              </a>
            </div>

            <div className="dark-card">
              <h3 className="font-bold text-white">Business Hours</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1AA]">Monday - Friday</span>
                  <span className="font-medium text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1AA]">Saturday</span>
                  <span className="font-medium text-white">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#A1A1AA]">Sunday</span>
                  <span className="font-medium text-white">Closed</span>
                </div>
              </div>
              <div className="mt-4 border-t border-[#1F1F1F] pt-4">
                <p className="text-xs text-[#A1A1AA]">Emergency support available 24/7 for existing clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Book a consultation</p>
            <h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">Choose a time to talk</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#A1A1AA]">Schedule a convenient time with our team and let us understand how Orbit Solution can help your business.</p>
          </div>

          <div className="mx-auto flex max-w-[520px] justify-center overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] p-4 shadow-[0_0_60px_rgba(124,58,237,0.14)] sm:p-8">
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

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Visit Our Office</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">Located in the heart of Colombo, Sri Lanka</p>
          </div>

          <div className="h-96 overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#0A0A0A] shadow-[0_0_60px_rgba(124,58,237,0.14)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15846.095167732883!2d79.8449025871582!3d6.8276192000000036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25bfaa6d8f65f%3A0x42ead91547135558!2sOrbit%20Solution!5e0!3m2!1sen!2slk!4v1789375185723!5m2!1sen!2slk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Orbit Solution Office Location"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[#1F1F1F] bg-[#050505] px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Quick Answers</h2>
          </div>

          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            {quickAnswers.map((faq) => (
              <div key={faq.q} className="dark-card">
                <h3 className="font-bold text-white">{faq.q}</h3>
                <p className="mt-2 leading-7 text-[#A1A1AA]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
