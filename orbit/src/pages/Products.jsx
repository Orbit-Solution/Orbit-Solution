import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { products } from '../data/products';

const Products = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <SEO
        title="Products | Orbit Solution"
        description="Explore Orbit Solution products for business management, HR, learning, analytics, customer relationships, and support."
        canonical="https://www.orbitsolution.site/products"
      />

      <section className="relative overflow-hidden border-b border-[#1F1F1F] px-4 py-24 sm:px-6 lg:px-8">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Orbit products</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">
            Practical systems for the way your business works.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#A1A1AA]">
            Ready-to-use platforms that help your teams manage work, understand performance, and serve customers better.
          </p>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="dark-card flex flex-col overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#1F1F1F] bg-[#111111]">
                <img
                  src={`/thumbnail/${product.id}.png`}
                  alt={`${product.name} product preview`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">{product.category}</p>
                <h2 className="mt-3 text-2xl font-bold">{product.name}</h2>
                <p className="mt-3 text-lg font-semibold leading-snug text-[#D4D4D8]">{product.tagline}</p>
                <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">{product.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-[#A1A1AA]">
                  {product.capabilities.slice(0, 3).map((capability) => (
                    <li key={capability} className="flex items-center gap-2">
                      <Check className="h-4 w-4 flex-none text-[#9B5CF6]" />
                      {capability}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/products/${product.id}`}
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#B78AF7]"
                >
                  Explore product <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;
