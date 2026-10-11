export const SITE_URL = 'https://www.orbitsolution.site';
export const BUSINESS_NAME = 'Orbit Solution';
export const BUSINESS_PHONE = '+61 2 8000 9410';
export const BUSINESS_EMAIL = 'info@orbitsolution.site';
export const BUSINESS_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Level 14, 175 Pitt Street',
  addressLocality: 'Sydney',
  addressRegion: 'NSW',
  postalCode: '2000',
  addressCountry: 'AU',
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
  areaServed: { '@type': 'Country', name: 'Australia' },
  address: BUSINESS_ADDRESS,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '-33.8694',
    longitude: '151.2064',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: BUSINESS_PHONE,
    contactType: 'customer service',
    email: BUSINESS_EMAIL,
    availableLanguage: ['English'],
  },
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