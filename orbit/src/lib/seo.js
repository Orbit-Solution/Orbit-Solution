export const SITE_URL = 'https://www.orbitsolution.site';
export const BUSINESS_NAME = 'Orbit Solution';
export const BUSINESS_PHONE = '+94 76 772 6096';
export const BUSINESS_EMAIL = 'info@orbitsolution.site';
export const BUSINESS_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Angulana Station Road, Laxapathiya',
  addressLocality: 'Moratuwa',
  addressRegion: 'Western Province',
  postalCode: '10400',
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
  description: 'Web development, AI automation, custom software, and digital marketing services based in Sri Lanka.',
  telephone: BUSINESS_PHONE,
  email: BUSINESS_EMAIL,
  priceRange: 'LKR 75,000 - 250,000',
  areaServed: { '@type': 'Country', name: 'Sri Lanka' },
  address: BUSINESS_ADDRESS,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '6.7969',
    longitude: '79.8816',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: BUSINESS_PHONE,
    contactType: 'customer service',
    email: BUSINESS_EMAIL,
    availableLanguage: ['English', 'Sinhala'],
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
  areaServed: { '@type': 'Country', name: 'Sri Lanka' },
  provider: { '@id': `${SITE_URL}/#organization` },
});