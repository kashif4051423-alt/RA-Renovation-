// SEO Helper Functions

/**
 * Generate meta tags object for Helmet
 */
export const generateMetaTags = (page) => {
  return {
    title: page.title,
    meta: [
      {
        name: 'description',
        content: page.description,
      },
      {
        name: 'keywords',
        content: page.keywords,
      },
      {
        property: 'og:title',
        content: page.title,
      },
      {
        property: 'og:description',
        content: page.description,
      },
      {
        property: 'og:url',
        content: page.url,
      },
      {
        property: 'og:type',
        content: page.type || 'website',
      },
      {
        name: 'twitter:title',
        content: page.title,
      },
      {
        name: 'twitter:description',
        content: page.description,
      },
    ],
    link: [
      {
        rel: 'canonical',
        href: page.url,
      },
    ],
  };
};

/**
 * Optimize image for web
 */
export const getOptimizedImageUrl = (url, width = 800, quality = 80) => {
  if (!url) return '';
  
  // For Unsplash images
  if (url.includes('unsplash.com')) {
    return `${url}?w=${width}&q=${quality}&auto=format&fit=crop`;
  }
  
  // For Pexels images
  if (url.includes('pexels.com')) {
    return url;
  }
  
  return url;
};

/**
 * Generate image srcset for responsive images
 */
export const generateImageSrcSet = (url, sizes = [320, 640, 960, 1280]) => {
  if (!url) return '';
  
  return sizes
    .map((size) => `${getOptimizedImageUrl(url, size)} ${size}w`)
    .join(', ');
};

/**
 * Sanitize URL for SEO
 */
export const sanitizeUrl = (url) => {
  if (!url) return '';
  return url
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '');
};

/**
 * Generate slug from text
 */
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-');
};

/**
 * Truncate text for meta descriptions
 */
export const truncateText = (text, length = 160) => {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.substring(0, length).trim() + '...';
};

/**
 * Check if URL is valid
 */
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Get domain from URL
 */
export const getDomain = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
};

/**
 * Format phone number for tel: link
 */
export const formatPhoneForTel = (phone) => {
  return phone.replace(/\D/g, '');
};

/**
 * Generate structured data for FAQ
 */
export const generateFAQSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

/**
 * Generate structured data for Review
 */
export const generateReviewSchema = (review) => ({
  '@context': 'https://schema.org',
  '@type': 'Review',
  reviewRating: {
    '@type': 'Rating',
    ratingValue: review.rating,
    bestRating: '5',
    worstRating: '1',
  },
  reviewBody: review.text,
  author: {
    '@type': 'Person',
    name: review.author,
  },
  datePublished: review.date,
});

/**
 * Generate structured data for Event
 */
export const generateEventSchema = (event) => ({
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: event.name,
  description: event.description,
  startDate: event.startDate,
  endDate: event.endDate,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: event.location,
    address: {
      '@type': 'PostalAddress',
      addressLocality: event.city,
      addressCountry: event.country,
    },
  },
  organizer: {
    '@type': 'Organization',
    name: event.organizer,
    url: event.organizerUrl,
  },
});

/**
 * Preload critical resources
 */
export const preloadResource = (href, as = 'script', type = 'text/javascript') => {
  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = href;
  link.as = as;
  if (type) link.type = type;
  document.head.appendChild(link);
};

/**
 * Prefetch resource
 */
export const prefetchResource = (href) => {
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = href;
  document.head.appendChild(link);
};

/**
 * Add JSON-LD script to document
 */
export const addJsonLd = (schema) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.innerHTML = JSON.stringify(schema);
  document.head.appendChild(script);
};

/**
 * Track page view for analytics
 */
export const trackPageView = (pageName, pageTitle) => {
  if (window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_path: pageName,
      page_title: pageTitle,
    });
  }
};

/**
 * Track event for analytics
 */
export const trackEvent = (eventName, eventData = {}) => {
  if (window.gtag) {
    window.gtag('event', eventName, eventData);
  }
};
