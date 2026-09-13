import { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import SEO from '../components/SEO';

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
      id: 'car-expert-ai',
      category: 'software',
      title: 'Automotive AI Customer Support RAG System',
      client: 'Car Expert Australia',
      industry: 'Automotive Network',
      problem: 'High inquiry volumes across timezones resulted in delayed customer responses and strained support staff.',
      solution: 'Architected a custom Retrieval-Augmented Generation (RAG) AI assistant integrated with vehicle documentation and CRM.',
      result: 'Reduced first response time from 3 hours to instant response, resolving 78% of tier-1 inquiries automatically.',
      technologies: ['Python', 'RAG AI', 'FastAPI', 'Vector DB', 'React'],
    },
    {
      id: 'ceylon-retail-pos',
      category: 'software',
      title: 'Omnichannel POS & Multi-Outlet Inventory System',
      client: 'Ceylon Retail Hub',
      industry: 'Retail & Distribution',
      problem: 'Manual inventory tracking across 4 physical retail outlets caused stock discrepancies and sales delays.',
      solution: 'Engineered a cloud-based real-time Point of Sale (POS) and inventory platform with offline resilience and automated low-stock alerts.',
      result: 'Saved 20+ manual bookkeeping hours weekly and eliminated 95% of stock discrepancies in the first quarter.',
      technologies: ['Node.js', 'PostgreSQL', 'React', 'Tailwind CSS', 'Docker'],
    },
    {
      id: 'lanka-voyages-booking',
      category: 'website',
      title: 'Direct Booking & Experience Showcase Platform',
      client: 'Lanka Voyages',
      industry: 'Tourism & Hospitality',
      problem: 'Heavy reliance on third-party booking portals resulted in high commissions and weak brand loyalty.',
      solution: 'Designed and deployed an ultra-fast, mobile-first booking website with interactive tour customizer and payment gateway.',
      result: 'Direct online booking revenue increased by 115% within 90 days of launch, with a 98/100 Google PageSpeed score.',
      technologies: ['React', 'Next.js', 'Stripe', 'Tailwind CSS', 'Vite'],
    },
    {
      id: 'quickdeliver-mobile-app',
      category: 'mobile',
      title: 'Last-Mile Delivery & Driver Dispatch App',
      client: 'QuickDeliver Logistics',
      industry: 'Logistics & Supply Chain',
      problem: 'Inefficient delivery routing and lack of live tracking caused high fuel costs and customer delivery disputes.',
      solution: 'Built cross-platform iOS and Android mobile apps featuring real-time GPS tracking, signature capture, and optimized route dispatch.',
      result: 'Cut average delivery turnaround times by 32% and achieved a 4.8-star driver and customer satisfaction rating.',
      technologies: ['React Native', 'Firebase', 'Google Maps API', 'Node.js'],
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const portfolioSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.orbitsolution.site/" },
        { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": "https://www.orbitsolution.site/portfolio" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Orbit Solution Case Studies & Portfolio",
      "url": "https://www.orbitsolution.site/portfolio",
      "description": "Featured client projects and software development case studies delivered by Orbit Solution.",
      "hasPart": projects.map((p) => ({
        "@type": "CreativeWork",
        "name": p.title,
        "headline": p.title,
        "author": { "@type": "Organization", "name": "Orbit Solution" },
        "description": p.solution
      }))
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Web Development Case Studies Sri Lanka | Orbit Solution"
        description="Explore Orbit Solution's verified case studies in web development, AI automation, custom software, and mobile apps for businesses worldwide."
        canonical="https://www.orbitsolution.site/portfolio"
        schema={portfolioSchema}
      />

      <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
        <div className="relative mx-auto max-w-[1200px] text-center">
          <span className="inline-flex rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]">
            Portfolio
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            Sri Lankan Web and Software Case Studies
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

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-2">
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
              <p className="mt-2 text-[#A1A1AA]">Try changing your search terms or selecting a different category.</p>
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
                <div className="text-3xl font-extrabold text-[#9B5CF6] sm:text-4xl">{number}</div>
                <div className="mt-2 text-sm text-[#A1A1AA]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
