import { useState } from 'react';
import { Filter, Search, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'ai', name: 'AI & Automation' },
    { id: 'web', name: 'Web Platforms' },
    { id: 'software', name: 'Cloud Software & POS' },
    { id: 'ecommerce', name: 'E-commerce' },
  ];

  const projects = [
    {
      id: 'car-expert',
      title: 'Automotive Knowledge RAG Assistant',
      client: 'Car Expert Automotive',
      location: 'Australia',
      category: 'ai',
      industry: 'Automotive & Logistics',
      problem: 'Technical support advisors and field mechanics spent up to 30 minutes parsing thousands of PDF repair manuals for diagnostic specifications.',
      solution: 'Engineered an isolated enterprise Retrieval-Augmented Generation (RAG) system with semantic vector search and verified technical citations.',
      result: 'Diagnostic query resolution time reduced from 30 minutes to under 5 seconds with 99.4% factual precision.',
      technologies: ['Python', 'OpenAI API', 'Pgvector', 'FastAPI', 'React', 'Tailwind CSS'],
    },
    {
      id: 'sterling-retail',
      title: 'Multi-Outlet Cloud POS & Real-Time Inventory',
      client: 'Sterling Retail Logistics',
      location: 'Melbourne, Australia',
      category: 'software',
      industry: 'Retail & Distribution',
      problem: 'Branch inventory stock levels were reconciled manually at midnight, leading to frequent out-of-stock discrepancies and checkout delays.',
      solution: 'Architected a low-latency cloud POS engine with offline fallback capabilities, barcode scanning, and instant cross-branch stock synchronization.',
      result: 'Checkout transaction speed doubled, shrinkage reduced by 85%, and executive team gained real-time mobile revenue visibility.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'WebSockets', 'Tailwind CSS', 'Docker'],
    },
    {
      id: 'pacific-horizon',
      title: 'Direct Reservation Engine & Multi-Currency Portal',
      client: 'Pacific Horizon Experiences',
      location: 'Sydney & International',
      category: 'web',
      industry: 'Tourism & Hospitality',
      problem: 'Over-reliance on third-party aggregators resulted in 18-22% commission losses and poor direct lead conversion on mobile devices.',
      solution: 'Engineered a lightning-fast responsive booking portal featuring dynamic tour customization, automated reservation alerts, and Stripe multi-currency processing.',
      result: 'Direct bookings surged by 140% in 60 days, cutting third-party platform fee dependency in half.',
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'Stripe', 'Supabase'],
    },
    {
      id: 'apex-legal',
      title: 'Automated Client Intake & Document Verification',
      client: 'Apex Commercial Chambers',
      location: 'Sydney, Australia',
      category: 'ai',
      industry: 'Legal & Professional Services',
      problem: 'Paralegals spent 15+ hours weekly transcribing KYC documents, passport scans, and corporate registries manually.',
      solution: 'Deployed an automated document intake pipeline with OCR extraction, identity verification checks, and automated folder structuring.',
      result: 'Onboarding time per corporate client dropped from 4 business days to under 4 hours.',
      technologies: ['Python OCR', 'Node.js', 'Document AI', 'Google Cloud', 'React'],
    },
    {
      id: 'aura-luxury',
      title: 'Luxury Watch Vault & International Storefront',
      client: 'Aura Luxury Vault',
      location: 'Melbourne & International',
      category: 'ecommerce',
      industry: 'Luxury Retail',
      problem: 'High-value buyers required certificates of authenticity verification, high-resolution 360 viewer, and secure escrow payments.',
      solution: 'Built a bespoke headless e-commerce store with automated laboratory certificate verification lookup and secure multi-tier payment authentication.',
      result: 'Generated $320K+ in international direct transactions within the first 6 months of launch.',
      technologies: ['React', 'Next.js', 'Tailwind CSS', 'Stripe', 'PostgreSQL', 'Cloudflare CDN'],
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.industry.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Portfolio & Case Studies | Orbit Solution Australia"
        description="Explore proven digital systems, custom cloud software, and AI automation workflows delivered by Orbit Solution for businesses in Australia and globally."
        canonical="https://www.orbitsolution.site/portfolio"
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Proven Track Record
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Engineered for Measurable Impact
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Explore production systems, operational software, and automation pipelines deployed for ambitious organizations.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-20 z-40 border-b border-white/[0.08] bg-[#080b13]/90 px-4 py-4 backdrop-blur-md">
        <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-white text-[#05070f]'
                    : 'border border-white/[0.1] bg-white/[0.02] text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search by keyword, client..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-white/[0.1] bg-[#0c101a] py-2 pl-10 pr-3 text-xs text-white outline-none transition placeholder:text-zinc-500 focus:border-white/[0.3]"
            />
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="mb-6 text-xs text-zinc-400">
            Showing {filteredProjects.length} verified case stud{filteredProjects.length !== 1 ? 'ies' : 'y'}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article key={project.id} className="dark-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
                      {project.industry}
                    </span>
                    <span className="rounded border border-white/[0.1] bg-white/[0.02] px-2 py-0.5 text-[10px] text-zinc-400">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white leading-snug">{project.title}</h3>
                  <div className="mt-1 text-xs text-zinc-400">
                    Client: <span className="text-zinc-200 font-medium">{project.client}</span>
                  </div>

                  <div className="mt-6 space-y-4 text-xs leading-relaxed border-t border-white/[0.06] pt-4">
                    <div>
                      <span className="font-semibold text-zinc-300">The Problem:</span>
                      <p className="mt-1 text-zinc-400">{project.problem}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-zinc-300">The Engineered Solution:</span>
                      <p className="mt-1 text-zinc-400">{project.solution}</p>
                    </div>
                    <div className="rounded-lg border border-white/[0.08] bg-[#090d16] p-3.5">
                      <div className="flex items-center gap-1.5 font-semibold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Outcome &amp; ROI</span>
                      </div>
                      <p className="mt-1 text-zinc-300">{project.result}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-20 text-center dark-card">
              <Filter className="mx-auto mb-3 h-10 w-10 text-zinc-500" />
              <h3 className="text-lg font-semibold text-white">No Matching Projects Found</h3>
              <p className="mt-1 text-xs text-zinc-400">Try adjusting your category filter or search query.</p>
            </div>
          )}
        </div>
      </section>

      {/* Aggregate Metrics Bar */}
      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container">
          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Key Statistics</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">Results That Move Business Forward</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['14d', 'Sprint Delivery Cycle'],
              ['99.8%', 'Production Reliability'],
              ['100%', 'Code & IP Ownership'],
              ['24/7', 'Continuous Support Coverage'],
            ].map(([number, label]) => (
              <div key={label} className="dark-card text-center p-6">
                <div className="text-4xl font-extrabold text-white font-mono">{number}</div>
                <div className="mt-2 text-xs text-zinc-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-[#090d16]">
        <div className="section-container text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Start Your Project</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Ready to Architect Your Digital Solution?</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Connect with our engineering team for a technical feasibility assessment and timeline estimate.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">
              Schedule a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/pricing" className="btn-secondary w-full sm:w-auto">
              View Pricing Packages
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;