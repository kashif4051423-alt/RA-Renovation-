// SEO Configuration for R A Interior Website
export const seoConfig = {
  site: {
    name: 'R A Interior & Renovation Experts',
    url: 'https://rainteriorexperts.com',
    description: 'Transform your space with Dubai\'s premier interior design and renovation experts. Specializing in luxury residential, commercial, and hospitality projects across UAE.',
    image: 'https://rainteriorexperts.com/og-image.jpg',
    twitterHandle: '@rainteriorexperts',
    phone: '+971559236455',
    email: 'info@rainteriorexperts.com',
  },
  pages: {
    home: {
      title: 'R A Interior & Renovation Experts Dubai | Luxury Interior Design & Home Renovation UAE',
      description: 'Transform your space with Dubai\'s premier interior design and renovation experts. Specializing in luxury residential, commercial, and hospitality projects across UAE. Call +971 55 923 6455 for a free consultation.',
      keywords: 'interior design Dubai, renovation Dubai, luxury interior design UAE, home renovation Dubai, villa renovation Dubai',
      path: '/',
    },
    services: {
      title: 'Interior Design & Renovation Services Dubai | R A Interior Experts',
      description: 'Explore our comprehensive interior design and renovation services including residential, commercial, and hospitality projects in Dubai and UAE.',
      keywords: 'interior design services Dubai, renovation services, custom furniture, project management',
      path: '/#services',
    },
    projects: {
      title: 'Interior Design Projects Portfolio | R A Interior Dubai',
      description: 'View our stunning portfolio of completed interior design and renovation projects across Dubai, Abu Dhabi, and UAE.',
      keywords: 'interior design projects, renovation portfolio, luxury villa design, apartment renovation',
      path: '/#projects',
    },
    about: {
      title: 'About R A Interior & Renovation Experts Dubai',
      description: 'Learn about our team of expert interior designers and renovation specialists serving Dubai and UAE since years.',
      keywords: 'about interior design company, professional designers Dubai',
      path: '/#about',
    },
    contact: {
      title: 'Contact R A Interior Experts | Free Consultation Dubai',
      description: 'Get in touch with our interior design experts for a free consultation. Call +971 55 923 6455 or fill our contact form.',
      keywords: 'contact interior designer Dubai, free consultation',
      path: '/#contact',
    },
  },
  social: {
    facebook: 'https://www.facebook.com/share/p/1BdaT57cBa/',
    instagram: 'https://www.instagram.com/rainteriorexperts?igsh=bGF0bTBrY2dvd3do',
    whatsapp: 'https://wa.me/971559236455',
  },
  location: {
    city: 'Dubai',
    region: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    latitude: 25.2048,
    longitude: 55.2708,
  },
  services: [
    {
      name: 'Interior Design',
      description: 'Bespoke interior design solutions tailored to your vision',
    },
    {
      name: 'Complete Renovation',
      description: 'Full-scale renovation services from concept to completion',
    },
    {
      name: 'Custom Furniture',
      description: 'Handcrafted furniture pieces designed for your space',
    },
    {
      name: 'Project Management',
      description: 'Professional project management and coordination',
    },
  ],
};

// Schema Markup Generators
export const generateOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: seoConfig.site.name,
  url: seoConfig.site.url,
  logo: `${seoConfig.site.url}/logo.jpg`,
  description: seoConfig.site.description,
  telephone: seoConfig.site.phone,
  email: seoConfig.site.email,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: seoConfig.site.phone,
    contactType: 'customer service',
    areaServed: 'AE',
    availableLanguage: ['en', 'ar'],
  },
  sameAs: [seoConfig.social.facebook, seoConfig.social.instagram],
  address: {
    '@type': 'PostalAddress',
    addressLocality: seoConfig.location.city,
    addressRegion: seoConfig.location.region,
    addressCountry: seoConfig.location.countryCode,
  },
});

export const generateLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: seoConfig.site.name,
  description: seoConfig.site.description,
  url: seoConfig.site.url,
  telephone: seoConfig.site.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: seoConfig.location.city,
    addressCountry: seoConfig.location.countryCode,
  },
  areaServed: [
    { '@type': 'City', name: 'Dubai' },
    { '@type': 'City', name: 'Abu Dhabi' },
    { '@type': 'City', name: 'Sharjah' },
  ],
});

export const generateBreadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const generateServiceSchema = (service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.description,
  provider: {
    '@type': 'Organization',
    name: seoConfig.site.name,
    url: seoConfig.site.url,
  },
  areaServed: {
    '@type': 'City',
    name: seoConfig.location.city,
  },
});

export const generateProductSchema = (project) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: project.name,
  description: project.description,
  image: project.image,
  brand: {
    '@type': 'Brand',
    name: seoConfig.site.name,
  },
  manufacturer: {
    '@type': 'Organization',
    name: seoConfig.site.name,
    url: seoConfig.site.url,
  },
});


// Get Schema Markup by Type
export const getSchemaMarkup = (type, data = {}) => {
  const schemas = {
    organization: generateOrganizationSchema(),
    localBusiness: generateLocalBusinessSchema(),
    service: generateServiceSchema(data),
    product: generateProductSchema(data),
    breadcrumb: generateBreadcrumbSchema(data),
  };
  return schemas[type] || null;
};
