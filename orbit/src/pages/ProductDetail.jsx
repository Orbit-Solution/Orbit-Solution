import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { getProduct } from '../data/products';

const ProductDetail = () => {
  const { productId } = useParams();
  const product = getProduct(productId);
  const [slide, setSlide] = useState(0);
  const slides = [0, 1, 2];

  if (!product) {
    return (
      <div className="min-h-screen bg-[#05070f] px-4 py-32 text-center text-white">
        <h1 className="text-3xl font-bold">Product Not Found</h1>
        <p className="mt-2 text-sm text-zinc-400">The product you are looking for does not exist or has been moved.</p>
        <Link to="/products" className="btn-secondary mt-6">
          &larr; Back to Products
        </Link>
      </div>
    );
  }

  const image = slide === 0 ? `/thumbnail/${product.id}.png` : `/thumbnail/${product.id}${slide}x.png`;
  const inquiry = `Hello Orbit Solution, I would like to learn more about ${product.name}. Product page: ${window.location.href}`;

  return (
    <div className="min-h-screen bg-[#05070f] text-[#c4c4c4]">
      <SEO
        title={`${product.name} | Orbit Solution Products`}
        description={product.tagline || product.overview}
        canonical={`https://www.orbitsolution.site/products/${product.id}`}
      />

      <section className="border-b border-white/[0.08] px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-container">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Products
          </Link>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-400">
                {product.category}
              </span>
              <h1 className="mt-3 text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
                {product.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-zinc-200 leading-snug">{product.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#c4c4c4]">{product.overview}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" /> Request Product Demo
                </Link>
                <a
                  href={`mailto:info@orbitsolution.site?subject=${encodeURIComponent(
                    `Inquiry regarding ${product.name}`
                  )}&body=${encodeURIComponent(inquiry)}`}
                  className="btn-secondary"
                >
                  <Mail className="h-4 w-4" /> Email Specification
                </a>
              </div>
            </div>

            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c101a]">
                <img
                  src={image}
                  alt={`${product.name} preview ${slide + 1}`}
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.src = '/Images/Hero.png';
                  }}
                />
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setSlide((slide + slides.length - 1) % slides.length)}
                  className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white backdrop-blur hover:bg-black"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setSlide((slide + 1) % slides.length)}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-white backdrop-blur hover:bg-black"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-3 flex gap-2">
                {slides.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-label={`Show image ${item + 1}`}
                    onClick={() => setSlide(item)}
                    className={`h-1 flex-1 rounded-full transition-all ${
                      slide === item ? 'bg-white' : 'bg-white/[0.1]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding border-b border-white/[0.08] bg-[#070a12]">
        <div className="section-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Core Architecture</span>
            <h2 className="mt-3 text-3xl font-bold text-white">Built for High Reliability from Day One</h2>
            <p className="mt-3 text-xs leading-relaxed text-[#c4c4c4]">
              Every module is crafted to integrate with your existing workflows, databases, and third-party tools.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {product.capabilities.map((capability) => (
              <div key={capability} className="dark-card p-4 flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 flex-none text-emerald-400" />
                <span className="text-xs font-medium text-white">{capability}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;