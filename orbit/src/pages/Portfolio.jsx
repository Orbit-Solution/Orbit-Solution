import { useState } from 'react';
import { Filter, Search } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'website', name: 'Websites' },
    { id: 'software', name: 'Software' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'marketing', name: 'Marketing' },
  ];

  const projects = [
    {
      id: 1,
      title: 'ABC Trading - Corporate Website',
      category: 'website',
      client: 'ABC Trading Ltd',
      industry: 'Import/Export',
      problem: 'No online presence, missing out on international business opportunities.',
      solution: 'Built a professional multilingual corporate website with product catalog, inquiry forms, and company profile.',
      result: '40% increase in international inquiries within 3 months. Enhanced brand credibility.',
      technologies: ['React', 'Node.js', 'MongoDB'],
    },
    {
      id: 2,
      title: 'Fashion Boutique - Inventory System',
      category: 'software',
      client: 'Fashion Boutique',
      industry: 'Retail Fashion',
      problem: 'Manual inventory tracking causing stock errors and time wastage.',
      solution: 'Custom inventory management system with barcode scanning, stock alerts, and sales analytics.',
      result: 'Saved 10+ hours weekly. Reduced stock errors by 95%. Real-time inventory visibility.',
      technologies: ['React', 'Express', 'PostgreSQL'],
    },
    {
      id: 3,
      title: 'Healthy Bites - Food Delivery App',
      category: 'mobile',
      client: 'Healthy Bites',
      industry: 'Food & Beverage',
      problem: 'Relying on third-party apps with high commission fees.',
      solution: 'Custom mobile app for iOS and Android with order management, payment integration, and delivery tracking.',
      result: 'Reduced commission costs by 60%. Direct customer relationships. 500+ app downloads in first month.',
      technologies: ['React Native', 'Firebase', 'Stripe'],
    },
    {
      id: 4,
      title: 'Tech Gadgets - E-commerce Store',
      category: 'ecommerce',
      client: 'Tech Gadgets LK',
      industry: 'Electronics Retail',
      problem: 'Social media sales were unorganized and difficult to scale.',
      solution: 'Full-featured e-commerce website with payment gateway, inventory sync, and order management.',
      result: '3x increase in monthly sales. Professional brand image. Automated order processing.',
      technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
    },
    {
      id: 5,
      title: 'Dental Care - Booking System',
      category: 'software',
      client: 'Smile Dental Care',
      industry: 'Healthcare',
      problem: 'Phone-based appointment booking causing double bookings and confusion.',
      solution: 'Online appointment booking system with calendar management, SMS reminders, and patient records.',
      result: 'Eliminated double bookings. 70% of appointments now booked online. Better patient experience.',
      technologies: ['Vue.js', 'Node.js', 'MySQL'],
    },
    {
      id: 6,
      title: 'Local Restaurant - Digital Marketing',
      category: 'marketing',
      client: 'Spice Garden Restaurant',
      industry: 'Restaurant',
      problem: 'Low foot traffic and minimal online visibility.',
      solution: 'Comprehensive digital marketing campaign including social media, Google Ads, and local SEO.',
      result: '150% increase in walk-in customers. 5-star Google ratings. Featured in local food blogs.',
      technologies: ['Meta Ads', 'Google Ads', 'SEO'],
    },
    {
      id: 7,
      title: 'Fitness Center - Membership Portal',
      category: 'software',
      client: 'FitLife Gym',
      industry: 'Fitness & Wellness',
      problem: 'Manual membership tracking and payment collection inefficiencies.',
      solution: 'Member portal with subscription management, attendance tracking, and automated billing.',
      result: '90% members using online portal. Automated renewals. Better member engagement.',
      technologies: ['React', 'Express', 'Stripe'],
    },
    {
      id: 8,
      title: 'Education Academy - Learning Platform',
      category: 'website',
      client: 'Smart Learn Academy',
      industry: 'Education',
      problem: 'Unable to offer online classes during pandemic.',
      solution: 'E-learning platform with video lessons, quizzes, progress tracking, and payment integration.',
      result: 'Reached 200+ students nationwide. 95% student satisfaction. New revenue stream.',
      technologies: ['React', 'Node.js', 'AWS'],
    },
    {
      id: 9,
      title: 'Salon Booking App',
      category: 'mobile',
      client: 'Glamour Salon',
      industry: 'Beauty & Wellness',
      problem: 'Customers calling for appointments; staff too busy to answer.',
      solution: 'Mobile app allowing customers to book services, view stylist availability, and make payments.',
      result: '80% bookings via app. Reduced missed calls. Higher customer retention.',
      technologies: ['Flutter', 'Firebase'],
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="relative mx-auto max-w-[1200px] text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Portfolio
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            Our Work Speaks for Itself
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#A1A1AA]">
            Real projects, real results. See how we've helped businesses transform digitally.
          </p>
        </div>
      </section>

      <section className="sticky top-20 z-40 border-y border-[#1F1F1F] bg-black/80 px-4 py-5 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category.id
                    ? 'bg-white text-black'
                    : 'border border-[#2A2A2A] bg-[#0A0A0A] text-[#A1A1AA] hover:border-[#7C3AED] hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#52525B]" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full rounded-full border border-[#2A2A2A] bg-[#0A0A0A] py-3 pl-12 pr-4 text-white outline-none transition placeholder:text-[#52525B] focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-6 text-[#A1A1AA]">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article key={project.id} className="dark-card group">
                <div className="mb-5 flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-[#1F1F1F] bg-[radial-gradient(circle_at_50%_30%,rgba(124,58,237,0.32),#0A0A0A_62%)]">
                  <span className="text-5xl font-black tracking-[-0.06em] text-white/15">{project.client.slice(0, 2).toUpperCase()}</span>
                  <span className="absolute mt-28 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-3 py-1 text-xs font-medium text-[#A1A1AA]">
                    {categories.find((category) => category.id === project.category)?.name}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white transition group-hover:text-[#9B5CF6]">{project.title}</h3>
                <div className="mt-2 text-sm text-[#A1A1AA]">
                  <span className="font-medium text-white">{project.client}</span> | {project.industry}
                </div>

                <div className="mt-5 space-y-4 text-sm leading-6">
                  <div>
                    <span className="font-semibold text-white">Problem:</span>
                    <p className="mt-1 text-[#A1A1AA]">{project.problem}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-white">Solution:</span>
                    <p className="mt-1 text-[#A1A1AA]">{project.solution}</p>
                  </div>
                  <div className="rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-4">
                    <span className="font-semibold text-white">Result:</span>
                    <p className="mt-1 text-[#A1A1AA]">{project.result}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#1F1F1F] pt-5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-[#2A2A2A] bg-[#111111] px-3 py-1 text-xs text-[#A1A1AA]">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center">
              <Filter className="mx-auto mb-4 h-16 w-16 text-[#52525B]" />
              <h3 className="text-xl font-semibold text-white">No projects found</h3>
              <p className="mt-2 text-[#A1A1AA]">Try adjusting your filters or search term</p>
            </div>
          )}
        </div>
      </section>

      <section className="px-4 py-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] rounded-2xl border border-[#7C3AED]/40 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.26),#0A0A0A_48%,#000_100%)] p-8 text-white shadow-[0_0_60px_rgba(124,58,237,0.25)] md:p-12">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Results That Matter</h2>
            <p className="mt-4 text-lg text-[#A1A1AA]">Numbers that showcase our commitment to client success</p>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {[
              ['100+', 'Projects Delivered'],
              ['50+', 'Happy Clients'],
              ['98%', 'Client Satisfaction'],
              ['24/7', 'Support Available'],
            ].map(([number, label]) => (
              <div key={label} className="rounded-2xl border border-[#2A2A2A] bg-black/50 p-6 text-center">
                <div className="text-5xl font-bold text-[#9B5CF6]">{number}</div>
                <div className="mt-2 text-[#A1A1AA]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] text-center">
          <h2 className="text-4xl font-bold tracking-[-0.02em]">Ready to Be Our Next Success Story?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#A1A1AA]">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a href="/contact" className="btn-glow rounded-full bg-white px-7 py-3.5 font-semibold text-black">
              Start Your Project
            </a>
            <a href="/pricing" className="btn-ghost-fill rounded-full border border-[#2A2A2A] px-7 py-3.5 font-semibold text-white">
              View Pricing
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
