import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code, 
  Smartphone, 
  Globe, 
  TrendingUp, 
  Shield, 
  Users,
  CheckCircle,
  Star,
  Zap,
  Target,
  Award
} from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Professional, responsive websites that convert visitors into customers.',
      features: ['Business Websites', 'E-commerce', 'Landing Pages', 'Redesign']
    },
    {
      icon: Code,
      title: 'Custom Software',
      description: 'Tailored software solutions to streamline your business operations.',
      features: ['Inventory Systems', 'CRM Solutions', 'Booking Systems', 'Dashboards']
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: ['Android Apps', 'iOS Apps', 'Cross-platform', 'App Maintenance']
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Grow your business with data-driven digital marketing strategies.',
      features: ['Social Media', 'Google Ads', 'Content Marketing', 'Branding']
    },
    {
      icon: Target,
      title: 'SEO & Optimization',
      description: 'Improve visibility and performance with comprehensive SEO services.',
      features: ['Local SEO', 'Speed Optimization', 'Ranking Improvement', 'Analytics']
    },
    {
      icon: Shield,
      title: 'Support & Maintenance',
      description: 'Keep your digital assets secure, updated, and running smoothly.',
      features: ['24/7 Support', 'Security Updates', 'Hosting Support', 'Bug Fixes']
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality'
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Skilled professionals with years of experience'
    },
    {
      icon: Shield,
      title: 'Reliable Support',
      description: '24/7 customer support and maintenance services'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our priority, always'
    }
  ];

  const testimonials = [
    {
      name: 'Ravi Perera',
      company: 'ABC Trading',
      image: null,
      rating: 5,
      text: 'Orbit Solution transformed our online presence. Our website is beautiful and our sales have increased by 40%!'
    },
    {
      name: 'Sanduni Fernando',
      company: 'Fashion Boutique',
      image: null,
      rating: 5,
      text: 'The inventory system they built has saved us hours every week. Highly recommended for any business!'
    },
    {
      name: 'Kasun Silva',
      company: 'Tech Startup',
      image: null,
      rating: 5,
      text: 'Professional team, affordable pricing, and excellent results. They delivered exactly what we needed.'
    }
  ];

  const stats = [
    { number: '100+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="section-container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <div className="inline-block">
                <span className="px-4 py-2 bg-accent-500 rounded-full text-sm font-medium">
                  🚀 Transform Your Business Digitally
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Affordable Digital Solutions for
                <span className="text-accent-400"> Growing Businesses</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200">
                We help small and medium businesses in Sri Lanka thrive online with 
                professional websites, custom software, and digital marketing services.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-secondary inline-flex items-center">
                  Get Free Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link to="/services" className="btn-outline inline-flex items-center bg-white text-primary-700 border-white hover:bg-gray-100">
                  View Services
                </Link>
              </div>
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-primary-600 border-2 border-white"></div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-200">50+ Happy Clients</p>
                </div>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <img 
                  src="/api/placeholder/600/400" 
                  alt="Digital Solutions" 
                  className="rounded-lg shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 shadow-sm">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-scale-in">
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">
              What We Offer
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Complete Digital Solutions for Your Business
            </h2>
            <p className="text-lg text-gray-600">
              From concept to launch and beyond, we provide everything you need to succeed online.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="card group hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                  <service.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/services" 
                  className="mt-6 inline-flex items-center text-primary-600 font-medium hover:text-primary-700"
                >
                  Learn More
                  <ArrowRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Your Success Partner in Digital Transformation
            </h2>
            <p className="text-lg text-gray-600">
              We combine expertise, affordability, and dedication to deliver exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-800 text-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wide">
              Client Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
              Trusted by Businesses Across Sri Lanka
            </h2>
            <p className="text-lg text-gray-200">
              Don't just take our word for it. Here's what our clients say about us.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-100 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-primary-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-300">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="bg-gradient-to-r from-primary-600 to-cyan-500 rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Get a free consultation and see how we can help you achieve your digital goals.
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
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
