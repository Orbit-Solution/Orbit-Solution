import { Link } from 'react-router-dom';
import { Home, HelpCircle } from 'lucide-react';
import { useEffect } from 'react';

const NotFound = () => {
  useEffect(() => {
    document.title = '404 - Page Not Found | Orbit Solution';
    const metaRobots = document.querySelector('meta[name="robots"]');
    if (metaRobots) {
      metaRobots.setAttribute('content', 'noindex, follow');
    }
    return () => {
      if (metaRobots) {
        metaRobots.setAttribute('content', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
      }
    };
  }, []);

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#05070f] px-4 py-24 text-center text-[#c4c4c4]">
      <div className="mx-auto max-w-md">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-2xl font-bold font-mono text-white">
          404
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          The requested route might have been reorganized, archived, or is temporarily unavailable.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" /> Go to Homepage
          </Link>
          <Link to="/contact" className="btn-secondary">
            <HelpCircle className="h-4 w-4" /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
