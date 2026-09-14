import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProduct } from '../data/products';

const ProductDetail = () => {
  const { productId } = useParams();
  const product = getProduct(productId);
  const [slide, setSlide] = useState(0);
  const slides = [0, 1, 2];

  if (!product) return <div className="min-h-screen px-4 py-32 text-center text-white"><h1 className="text-4xl font-bold">Product not found</h1><Link to="/products" className="mt-6 inline-block text-[#B78AF7]">Back to Products</Link></div>;

  const image = slide === 0 ? `/thumbnail/${product.id}.png` : `/thumbnail/${product.id}${slide}x.png`;
  const inquiry = `Hello Orbit Solution, I would like to learn more about ${product.name}. Product page: ${window.location.href}`;

  return <div className="min-h-screen bg-black text-white">
    <section className="border-b border-[#1F1F1F] px-4 py-12 sm:px-6 lg:px-8"><div className="mx-auto max-w-[1200px]"><Link to="/products" className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to Products</Link><div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">{product.category}</p><h1 className="mt-4 text-5xl font-extrabold tracking-[-0.03em] sm:text-7xl">{product.name}</h1><p className="mt-6 text-2xl font-semibold leading-tight text-[#D4D4D8]">{product.tagline}</p><p className="mt-6 max-w-xl text-lg leading-8 text-[#A1A1AA]">{product.overview}</p><div className="mt-8 flex flex-wrap gap-3"><a href={`https://wa.me/94767726096?text=${encodeURIComponent(inquiry)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-black"><MessageCircle className="h-5 w-5" /> Inquire on WhatsApp</a><a href={`mailto:info@orbitsolution.lk?subject=${encodeURIComponent(`Inquiry about ${product.name}`)}&body=${encodeURIComponent(inquiry)}`} className="inline-flex items-center gap-2 rounded-full border border-[#2A2A2A] px-6 py-3 font-semibold text-white transition hover:border-[#7C3AED]"><Mail className="h-5 w-5" /> Email inquiry</a></div></div><div><div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#111111]"><img src={image} alt={`${product.name} preview ${slide + 1}`} className="h-full w-full object-cover" onError={(event) => { event.currentTarget.src = '/Images/Hero.png'; }} /><button type="button" aria-label="Previous image" onClick={() => setSlide((slide + slides.length - 1) % slides.length)} className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur"><ArrowLeft className="h-4 w-4" /></button><button type="button" aria-label="Next image" onClick={() => setSlide((slide + 1) % slides.length)} className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur"><ArrowRight className="h-4 w-4" /></button></div><div className="mt-3 flex gap-2">{slides.map((item) => <button key={item} type="button" aria-label={`Show image ${item + 1}`} onClick={() => setSlide(item)} className={`h-1.5 flex-1 rounded-full transition ${slide === item ? 'bg-[#9B5CF6]' : 'bg-[#2A2A2A]'}`} />)}</div></div></div></div></section>
    <section className="px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9B5CF6]">What it includes</p><h2 className="mt-3 text-4xl font-bold">Built to be useful from day one.</h2></div><div className="grid gap-4 sm:grid-cols-2">{product.capabilities.map((capability) => <div key={capability} className="dark-card flex items-start gap-3"><Check className="mt-1 h-5 w-5 flex-none text-[#9B5CF6]" /><span className="font-medium text-white">{capability}</span></div>)}</div></div></section>
  </div>;
};

export default ProductDetail;