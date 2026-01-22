import { Link } from 'react-router-dom';
import { 
  Globe, 
  Code, 
  Smartphone, 
  TrendingUp, 
  Target, 
  Shield,
  CheckCircle,
  ArrowRight,
  Layers,
  ShoppingCart,
  FileText,
  Wrench,
  Database,
  Calendar,
  Users,
  BarChart,
  Megaphone,
  Search,
  Zap,
  Lock,
  Server
} from 'lucide-react';

const Services = () => {
  const mainServices = [
    {
      id: 'web',
      icon: Globe,
      title: 'Website Development',
      description: 'Create a powerful online presence with our professional website development services.',
      tagline: 'Your Digital Storefront',
      features: [
        'Business Websites - Professional sites that showcase your brand',
        'Corporate Websites - Enterprise-level solutions with advanced features',
        'Landing Pages - High-converting pages for campaigns',
        'Website Redesign - Modernize your existing website',
        'E-commerce Stores - Fully functional online shops',
        'Portfolio Websites - Showcase your work beautifully'
      ],
      benefits: [
        'Responsive Design (Mobile, Tablet, Desktop)',
        'Fast Loading Speed',
        'SEO-Friendly Structure',
        'Easy Content Management',
        'Secure & Reliable',
        '30 Days Free Support'
      ],
      color: 'blue'
    },
    {
      id: 'software',
      icon: Code,
      title: 'Custom Software & Web Applications',
      description: 'Tailored software solutions designed specifically for your business needs.',
      tagline: 'Automate & Scale Your Business',
      features: [
        'Inventory Management Systems - Track stock in real-time',
        'Booking & Reservation Systems - Automated scheduling',
        'CRM Systems - Manage customer relationships effectively',
        'Admin Dashboards - Powerful business analytics',
        'Point of Sale (POS) Systems - Streamline transactions',
        'Document Management Systems - Organize and access files easily'
      ],
      benefits: [
        'Custom Built for Your Workflow',
        'Cloud-Based Access Anywhere',
        'User-Friendly Interface',
        'Data Security & Backup',
        'Scalable Architecture',
        'Training & Documentation Included'
      ],
      color: 'purple'
    },
    {
      id: 'mobile',
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Reach your customers anywhere with native and cross-platform mobile applications.',
      tagline: 'Your Business in Every Pocket',
      features: [
        'Android App Development - Native Android applications',
        'iOS App Development - Native iPhone & iPad apps',
        'Cross-Platform Apps - One codebase for both platforms',
        'App Redesign & Updates - Modernize existing apps',
        'App Store Optimization - Increase visibility',
        'App Maintenance - Ongoing support and updates'
      ],
      benefits: [
        'Native & Hybrid Options',
        'Beautiful UI/UX Design',
        'Push Notifications',
        'Offline Functionality',
        'App Store Submission Support',
        'Analytics Integration'
      ],
      color: 'green'
    },
    {
      id: 'marketing',
      icon: TrendingUp,
      title: 'Digital Marketing',
      description: 'Grow your business with data-driven marketing strategies that deliver results.',
      tagline: 'Reach More Customers Online',
      features: [
        'Social Media Marketing - Facebook, Instagram, LinkedIn',
        'Google Ads Campaigns - Targeted paid advertising',
        'Content Marketing - Engaging content that converts',
        'Email Marketing - Build and nurture customer relationships',
        'Online Branding - Create a memorable brand identity',
        'Influencer Marketing - Leverage social influence'
      ],
      benefits: [
        'Targeted Audience Reach',
        'Measurable Results & ROI',
        'Monthly Performance Reports',
        'Strategy Consultation',
        'Ad Creative Design',
        'Campaign Optimization'
      ],
      color: 'orange'
    },
    {
      id: 'seo',
      icon: Target,
      title: 'SEO & Optimization',
      description: 'Improve your online visibility and rank higher on search engines.',
      tagline: 'Get Found on Google',
      features: [
        'Local SEO - Dominate local search results',
        'Website Speed Optimization - Lightning-fast loading times',
        'Search Engine Ranking - Climb to the top of Google',
        'Technical SEO Audit - Identify and fix issues',
        'Keyword Research - Target the right search terms',
        'Content Optimization - SEO-friendly content'
      ],
      benefits: [
        'Higher Google Rankings',
        'Increased Organic Traffic',
        'Better User Experience',
        'Improved Conversion Rates',
        'Detailed Analytics Reports',
        'Ongoing Monitoring & Updates'
      ],
      color: 'cyan'
    },
    {
      id: 'support',
      icon: Shield,
      title: 'Maintenance & Support',
      description: 'Keep your digital assets secure, updated, and running at peak performance.',
      tagline: 'Peace of Mind, Always',
      features: [
        'Monthly Website Maintenance - Regular updates and backups',
        'Security Monitoring - Protection against threats',
        'Bug Fixes & Updates - Quick problem resolution',
        'Hosting Support - Reliable server management',
        'Domain Management - Renewal and DNS configuration',
        'Performance Monitoring - Uptime and speed tracking'
      ],
      benefits: [
        '24/7 Emergency Support',
        'Regular Backups',
        'Security Updates',
        'Priority Response Time',
        'Monthly Reports',
        'Flexible Plans'
      ],
      color: 'red'
    }
  ];

  const colorClasses = {
    blue: {
      bg: 'bg-blue-100',
      text: 'text-blue-600',
      hover: 'hover:bg-blue-600',
      gradient: 'from-blue-600 to-cyan-500'
    },
    purple: {
      bg: 'bg-purple-100',
      text: 'text-purple-600',
      hover: 'hover:bg-purple-600',
      gradient: 'from-purple-600 to-pink-500'
    },
    green: {
      bg: 'bg-green-100',
      text: 'text-green-600',
      hover: 'hover:bg-green-600',
      gradient: 'from-green-600 to-emerald-500'
    },
    orange: {
      bg: 'bg-orange-100',
      text: 'text-orange-600',
      hover: 'hover:bg-orange-600',
      gradient: 'from-orange-600 to-red-500'
    },
    cyan: {
      bg: 'bg-cyan-100',
      text: 'text-cyan-600',
      hover: 'hover:bg-cyan-600',
      gradient: 'from-cyan-600 to-blue-500'
    },
    red: {
      bg: 'bg-red-100',
      text: 'text-red-600',
      hover: 'hover:bg-red-600',
      gradient: 'from-red-600 to-orange-500'
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white py-20">
        <div className="section-container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Complete Digital Solutions
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            From websites to mobile apps, marketing to maintenance - we provide everything 
            your business needs to succeed in the digital world.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="space-y-20">
            {mainServices.map((service, index) => {
              const colors = colorClasses[service.color];
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={service.id} 
                  id={service.id}
                  className="scroll-mt-20"
                >
                  <div className={`grid md:grid-cols-2 gap-12 items-center ${isEven ? '' : 'md:grid-flow-dense'}`}>
                    {/* Content */}
                    <div className={isEven ? 'md:order-1' : 'md:order-2'}>
                      <div className={`inline-block px-4 py-2 ${colors.bg} ${colors.text} rounded-full text-sm font-medium mb-4`}>
                        {service.tagline}
                      </div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        {service.title}
                      </h2>
                      <p className="text-lg text-gray-600 mb-6">
                        {service.description}
                      </p>

                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <Layers className="w-5 h-5 mr-2 text-primary-600" />
                            What We Offer
                          </h3>
                          <ul className="space-y-2">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start text-gray-700">
                                <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <Zap className="w-5 h-5 mr-2 text-primary-600" />
                            Benefits
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.benefits.map((benefit, idx) => (
                              <div key={idx} className="flex items-center text-sm text-gray-700">
                                <div className={`w-2 h-2 rounded-full ${colors.bg} ${colors.text} mr-2`}></div>
                                {benefit}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <Link 
                        to="/contact" 
                        className={`mt-6 inline-flex items-center px-6 py-3 bg-gradient-to-r ${colors.gradient} text-white rounded-lg font-medium hover:shadow-xl transition-all`}
                      >
                        Get Started
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Link>
                    </div>

                    {/* Visual */}
                    <div className={isEven ? 'md:order-2' : 'md:order-1'}>
                      <div className="relative">
                        <div className={`bg-gradient-to-br ${colors.gradient} rounded-2xl p-12 shadow-2xl`}>
                          <service.icon className="w-32 h-32 mx-auto text-white opacity-90" />
                        </div>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent-400 rounded-full blur-3xl opacity-30"></div>
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-cyan-400 rounded-full blur-3xl opacity-30"></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Simple Process
            </h2>
            <p className="text-lg text-gray-600">
              We make it easy to get started and deliver results fast.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Discuss your needs and goals' },
              { step: '02', title: 'Planning', description: 'Create a detailed project roadmap' },
              { step: '03', title: 'Development', description: 'Build your solution with expertise' },
              { step: '04', title: 'Launch & Support', description: 'Go live and provide ongoing support' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{process.step}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
                {index < 3 && (
                  <ArrowRight className="w-6 h-6 text-gray-400 mx-auto mt-4 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-cyan-500">
        <div className="section-container text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="btn-secondary bg-white text-primary-700 hover:bg-gray-100">
              Get Free Quote
            </Link>
            <Link to="/pricing" className="px-6 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary-700 transition-all">
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
