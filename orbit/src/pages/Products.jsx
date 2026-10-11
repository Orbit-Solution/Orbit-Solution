import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { products } from '../data/products';

const Products = () => {
  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title="Products & Software Solutions | Orbit Solution"
        description="Explore ready-to-deploy platforms and software modules built by Orbit Solution for business operations, customer relations, and automated workflow management."
        canonical="https://www.orbitsolution.site/products"
      />

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.08] px-4 py-20 md:py-28">
        <div className="section-container text-center">
          <span className="inline-flex rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
            Software Suite
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
            Ready-to-Deploy Business Platforms
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Pre-architected operational systems and modular platforms designed to help your teams collaborate, track performance, and serve clients seamlessly.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding border-b border-white/[0.08]">
        <div className="section-container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.id} className="dark-card flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#080b13]">
                    <img
                      src={`/thumbnail/${product.id}.png`}
                      alt={`${product.name} product preview`}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <div className="pt-6">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
                      {product.category}
                    </span>
                    <h2 className="mt-2 text-xl font-bold text-white">{product.name}</h2>
                    <p className="mt-2 text-xs font-medium text-zinc-300 leading-snug">{product.tagline}</p>
                    <p className="mt-3 text-xs leading-relaxed text-[#c4c4c4]">{product.description}</p>
                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                      {product.capabilities.slice(0, 3).map((capability) => (
                        <li key={capability} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 flex-none text-emerald-400" />
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <Link
                    to={`/products/${product.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300"
                  >
                    Explore Product Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[#090d16]">
        <div className="section-container text-center max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Need Customization?</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold text-white">Require a Tailored Version of Our Software?</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#c4c4c4]">
            Every product can be white-labeled, extended with custom business logic, or deployed on your private cloud infrastructure.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="btn-primary">
              Discuss Custom Implementation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
