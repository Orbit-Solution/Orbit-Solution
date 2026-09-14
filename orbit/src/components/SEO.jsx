import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS_NAME, SITE_URL, organizationSchema } from '../lib/seo';

/**
 * Reusable SEO & Head Management Component for React Router SPA
 * Dynamically updates document title, meta tags, canonical link, and JSON-LD schema.
 */
const SEO = ({
  title,
  description,
  canonical,
  type = 'website',
  image = `${SITE_URL}/Logos/3.png`,
  schema = null,
}) => {
  const location = useLocation();
  const siteName = BUSINESS_NAME;
  const currentCanonical = canonical || `${SITE_URL}${location.pathname}`;

  useEffect(() => {
    // 1. Update Document Title
    const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
    document.title = fullTitle;

    // Helper to safely set or create a meta tag
    const setMetaTag = (attributeName, attributeValue, content) => {
      if (!content) return;
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Update Standard Meta Tags
    if (description) {
      setMetaTag('name', 'description', description);
    }

    // 3. Update Canonical Link Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentCanonical);

    // 4. Update Open Graph Tags
    setMetaTag('property', 'og:title', fullTitle);
    if (description) setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', currentCanonical);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:image:alt', `${siteName} logo`);
    setMetaTag('property', 'og:site_name', siteName);

    // 5. Update Twitter Card Tags
    setMetaTag('name', 'twitter:title', fullTitle);
    if (description) setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', image);

    // 6. Handle Route-Specific Structured Data (JSON-LD)
    let schemaScript = document.getElementById('route-schema');
    const schemaGraph = Array.isArray(schema) ? [organizationSchema, ...schema] : [organizationSchema, ...(schema ? [schema] : [])];
    if (schemaGraph.length) {
      if (!schemaScript) {
        schemaScript = document.createElement('script');
        schemaScript.id = 'route-schema';
        schemaScript.type = 'application/ld+json';
        document.head.appendChild(schemaScript);
      }
      schemaScript.textContent = JSON.stringify(schemaGraph);
    } else if (schemaScript) {
      schemaScript.remove();
    }

    // Cleanup on unmount / route transition
    return () => {
      const existingScript = document.getElementById('route-schema');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [title, description, currentCanonical, type, image, schema, siteName]);

  return null;
};

export default SEO;
