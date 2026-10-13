export const SITE_URL = 'https://www.orbitsolution.site';
export const BUSINESS_NAME = 'Orbit Solution';
export const BUSINESS_PHONE = '+61 402 588 926';
export const BUSINESS_EMAIL = 'info@orbitsolution.site';
export const BUSINESS_ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Perth',
  addressRegion: 'WA',
  addressCountry: 'AU',
};

export const SRI_LANKA_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: "69/10 St. Mary's Road",
  addressLocality: 'Mount Lavinia',
  addressCountry: 'LK',
};

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  '@id': `${SITE_URL}/#organization`,
  name: BUSINESS_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/Logos/3.png`,
  image: `${SITE_URL}/Logos/3.png`,
  description: 'Web development, AI automation, custom software, and digital engineering services in Australia.',
  telephone: BUSINESS_PHONE,
  email: BUSINESS_EMAIL,
  priceRange: '$299 - $4,999 AUD',
  areaServed: [
    { '@type': 'Country', name: 'Australia' },
    { '@type': 'Country', name: 'Sri Lanka' },
  ],
  address: [BUSINESS_ADDRESS, SRI_LANKA_ADDRESS],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '-31.9505',
    longitude: '115.8605',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: BUSINESS_PHONE,
      contactType: 'customer service',
      email: BUSINESS_EMAIL,
      availableLanguage: ['English'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+94729855168',
      contactType: 'customer service',
      email: BUSINESS_EMAIL,
      availableLanguage: ['English', 'Sinhala', 'Tamil'],
    },
  ],
};

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const serviceSchema = (name, serviceType, description, path = '/services') => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType,
  description,
  url: `${SITE_URL}${path}`,
  areaServed: { '@type': 'Country', name: 'Australia' },
  provider: { '@id': `${SITE_URL}/#organization` },
});
