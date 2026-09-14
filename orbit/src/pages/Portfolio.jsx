import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

const Products = () => (
  <div className="min-h-screen bg-black text-white">
    <section className="relative overflow-hidden px-4 py-28 sm:px-6 lg:px-8">
      <div className="dot-grid absolute inset-0 opacity-40" />
      <div className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-[#7C3AED]/25 blur-[120px]" />
      <div className="relative mx-auto max-w-[1200px] text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/60 bg-[#7C3AED]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#A1A1AA]"><Sparkles className="h-3.5 w-3.5 text-[#9B5CF6]" /> Orbit Solution ecosystem</span>
        <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-extrabold leading-tight tracking-[-0.03em] sm:text-7xl">Products that move your business forward</h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#A1A1AA]">Connected platforms for the way modern organizations work, grow, serve, and make decisions.</p>
      </div>
    </section>

    <section className="border-y border-[#1F1F1F] bg-[#050505] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">The Orbit ecosystem</p><h2 className="mt-3 text-4xl font-bold tracking-[-0.02em] sm:text-5xl">One foundation. Many possibilities.</h2></div><p className="max-w-md text-[#A1A1AA]">Explore a connected set of products designed to make work clearer, faster, and more adaptable.</p></div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <Link key={product.id} to={`/products/${product.id}`} className="dark-card group flex flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#7C3AED]"><div className="relative aspect-[16/10] overflow-hidden border-b border-[#1F1F1F] bg-[#111111]"><img src={`/thumbnail/${product.id}.png`} alt={`${product.name} thumbnail`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" onError={(event) => { event.currentTarget.src = '/Images/Hero.png'; }} /><span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-xs font-medium text-[#D4D4D8] backdrop-blur">{product.category}</span></div><div className="flex flex-1 flex-col p-6"><h3 className="text-2xl font-bold transition group-hover:text-[#B78AF7]">{product.name}</h3><p className="mt-3 flex-1 leading-7 text-[#A1A1AA]">{product.description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">Explore product <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></div></Link>)}
        </div>
      </div>
    </section>

    <section className="px-4 py-28 sm:px-6 lg:px-8"><div className="mx-auto max-w-[1200px] rounded-2xl border border-[#7C3AED]/40 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.26),#0A0A0A_48%,#000_100%)] p-8 text-center shadow-[0_0_60px_rgba(124,58,237,0.18)] md:p-12"><p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">Need something different?</p><h2 className="mt-4 text-4xl font-bold tracking-[-0.02em] sm:text-5xl">Build around your business</h2><p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#A1A1AA]">Orbit Framework gives you the foundation to turn a specific business requirement into a working digital solution.</p><Link to="/contact" className="btn-glow mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-black">Talk to our team <ArrowRight className="h-5 w-5" /></Link></div></section>
  </div>
);

export default Products;