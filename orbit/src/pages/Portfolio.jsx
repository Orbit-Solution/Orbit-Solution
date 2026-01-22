import { useState } from 'react';
import { ExternalLink, Search, Filter } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'website', name: 'Websites' },
    { id: 'software', name: 'Software' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'marketing', name: 'Marketing' }
  ];

  const projects = [
    {
      id: 1,
      title: 'ABC Trading - Corporate Website',
      category: 'website',
      image: '/api/placeholder/600/400',
      client: 'ABC Trading Ltd',
      industry: 'Import/Export',
      problem: 'No online presence, missing out on international business opportunities.',
      solution: 'Built a professional multilingual corporate website with product catalog, inquiry forms, and company profile.',
      result: '40% increase in international inquiries within 3 months. Enhanced brand credibility.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      id: 2,
      title: 'Fashion Boutique - Inventory System',
      category: 'software',
      image: '/api/placeholder/600/400',
      client: 'Fashion Boutique',
      industry: 'Retail Fashion',
      problem: 'Manual inventory tracking causing stock errors and time wastage.',
      solution: 'Custom inventory management system with barcode scanning, stock alerts, and sales analytics.',
      result: 'Saved 10+ hours weekly. Reduced stock errors by 95%. Real-time inventory visibility.',
      technologies: ['React', 'Express', 'PostgreSQL'],
      link: '#'
    },
    {
      id: 3,
      title: 'Healthy Bites - Food Delivery App',
      category: 'mobile',
      image: '/api/placeholder/600/400',
      client: 'Healthy Bites',
      industry: 'Food & Beverage',
      problem: 'Relying on third-party apps with high commission fees.',
      solution: 'Custom mobile app for iOS and Android with order management, payment integration, and delivery tracking.',
      result: 'Reduced commission costs by 60%. Direct customer relationships. 500+ app downloads in first month.',
      technologies: ['React Native', 'Firebase', 'Stripe'],
      link: '#'
    },
    {
      id: 4,
      title: 'Tech Gadgets - E-commerce Store',
      category: 'ecommerce',
      image: '/api/placeholder/600/400',
      client: 'Tech Gadgets LK',
      industry: 'Electronics Retail',
      problem: 'Social media sales were unorganized and difficult to scale.',
      solution: 'Full-featured e-commerce website with payment gateway, inventory sync, and order management.',
      result: '3x increase in monthly sales. Professional brand image. Automated order processing.',
      technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
      link: '#'
    },
    {
      id: 5,
      title: 'Dental Care - Booking System',
      category: 'software',
      image: '/api/placeholder/600/400',
      client: 'Smile Dental Care',
      industry: 'Healthcare',
      problem: 'Phone-based appointment booking causing double bookings and confusion.',
      solution: 'Online appointment booking system with calendar management, SMS reminders, and patient records.',
      result: 'Eliminated double bookings. 70% of appointments now booked online. Better patient experience.',
      technologies: ['Vue.js', 'Node.js', 'MySQL'],
      link: '#'
    },
    {
      id: 6,
      title: 'Local Restaurant - Digital Marketing',
      category: 'marketing',
      image: '/api/placeholder/600/400',
      client: 'Spice Garden Restaurant',
      industry: 'Restaurant',
      problem: 'Low foot traffic and minimal online visibility.',
      solution: 'Comprehensive digital marketing campaign including social media, Google Ads, and local SEO.',
      result: '150% increase in walk-in customers. 5-star Google ratings. Featured in local food blogs.',
      technologies: ['Meta Ads', 'Google Ads', 'SEO'],
      link: '#'
    },
    {
      id: 7,
      title: 'Fitness Center - Membership Portal',
      category: 'software',
      image: '/api/placeholder/600/400',
      client: 'FitLife Gym',
      industry: 'Fitness & Wellness',
      problem: 'Manual membership tracking and payment collection inefficiencies.',
      solution: 'Member portal with subscription management, attendance tracking, and automated billing.',
      result: '90% members using online portal. Automated renewals. Better member engagement.',
      technologies: ['React', 'Express', 'Stripe'],
      link: '#'
    },
    {
      id: 8,
      title: 'Education Academy - Learning Platform',
      category: 'website',
      image: '/api/placeholder/600/400',
      client: 'Smart Learn Academy',
      industry: 'Education',
      problem: 'Unable to offer online classes during pandemic.',
      solution: 'E-learning platform with video lessons, quizzes, progress tracking, and payment integration.',
      result: 'Reached 200+ students nationwide. 95% student satisfaction. New revenue stream.',
      technologies: ['React', 'Node.js', 'AWS'],
      link: '#'
    },
    {
      id: 9,
      title: 'Salon Booking App',
      category: 'mobile',
      image: '/api/placeholder/600/400',
      client: 'Glamour Salon',
      industry: 'Beauty & Wellness',
      problem: 'Customers calling for appointments; staff too busy to answer.',
      solution: 'Mobile app allowing customers to book services, view stylist availability, and make payments.',
      result: '80% bookings via app. Reduced missed calls. Higher customer retention.',
      technologies: ['Flutter', 'Firebase'],
      link: '#'
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white py-20">
        <div className="section-container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Work Speaks for Itself
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Real projects, real results. See how we've helped businesses transform digitally.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-white border-b sticky top-20 z-40 shadow-sm">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-gray-50">
        <div className="section-container">
          <div className="mb-6 text-gray-600">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="card group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
                      {categories.find(c => c.id === project.category)?.name}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                
                <div className="text-sm text-gray-600 mb-4">
                  <span className="font-medium">{project.client}</span> • {project.industry}
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-gray-900">Problem:</span>
                    <p className="text-gray-600 mt-1">{project.problem}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">Solution:</span>
                    <p className="text-gray-600 mt-1">{project.solution}</p>
                  </div>
                  <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
                    <span className="font-semibold text-green-800">Result:</span>
                    <p className="text-green-700 mt-1">{project.result}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Filter className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try adjusting your filters or search term</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="bg-gradient-to-br from-primary-900 to-primary-700 rounded-2xl p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Results That Matter
              </h2>
              <p className="text-xl text-gray-200">
                Numbers that showcase our commitment to client success
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-accent-400 mb-2">100+</div>
                <div className="text-lg">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent-400 mb-2">50+</div>
                <div className="text-lg">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent-400 mb-2">98%</div>
                <div className="text-lg">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-accent-400 mb-2">24/7</div>
                <div className="text-lg">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gray-50">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/contact" className="btn-primary">
              Start Your Project
            </a>
            <a href="/pricing" className="btn-outline">
              View Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
