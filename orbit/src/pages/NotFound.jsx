import { Link } from 'react-router-dom';
import { ArrowRight, Home, HelpCircle } from 'lucide-react';
import { useEffect } from 'react';

const NotFound = () => {
  useEffect(() => {
    document.title = '404 - Page Not Found | Orbit Solution';
    let metaRobots = document.querySelector('meta[name="robots"]');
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
    <div className="flex min-h-[70vh] items-center justify-center bg-black px-4 py-24 text-center text-white">
      <div className="mx-auto max-w-lg">
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 text-3xl font-extrabold text-[#9B5CF6]">
          404
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Page Not Found</h1>
        <p className="mt-4 text-base leading-7 text-[#A1A1AA]">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black"
          >
            <Home className="h-4 w-4" /> Go to Homepage
          </Link>
          <Link
            to="/contact"
            className="btn-ghost-fill inline-flex items-center justify-center gap-2 rounded-full border border-[#2A2A2A] px-6 py-3 font-semibold text-white"
          >
            <HelpCircle className="h-4 w-4" /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
