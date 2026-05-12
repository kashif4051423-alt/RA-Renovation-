import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../config/seoConfig';

/**
 * SEO Head Component - Manages all meta tags and schema markup
 */
const SEOHead = ({ 
  title, 
  description, 
  keywords, 
  image, 
  url, 
  type = 'website',
  schema = null,
  children 
}) => {
  const finalTitle = title || seoConfig.pages.home.title;
  const finalDescription = description || seoConfig.pages.home.description;
  const finalKeywords = keywords || seoConfig.pages.home.keywords;
  const finalImage = image || seoConfig.site.image;
  const finalUrl = url || seoConfig.site.url;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{finalTitle}</title>
      <meta name="title" content={finalTitle} />
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      <meta name="author" content={seoConfig.site.name} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta name="copyright" content={seoConfig.site.name} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={finalTitle} />
      <meta property="og:locale" content="en_AE" />
      <meta property="og:site_name" content={seoConfig.site.name} />
      <meta property="og:phone_number" content={seoConfig.site.phone} />
      <meta property="og:email" content={seoConfig.site.email} />
      <meta property="og:locality" content={seoConfig.location.city} />
      <meta property="og:region" content={seoConfig.location.region} />
      <meta property="og:country-name" content={seoConfig.location.country} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={finalUrl} />
      <meta property="twitter:title" content={finalTitle} />
      <meta property="twitter:description" content={finalDescription} />
      <meta property="twitter:image" content={finalImage} />
      <meta property="twitter:image:alt" content={finalTitle} />
      <meta name="twitter:creator" content={seoConfig.site.twitterHandle} />

      {/* Canonical URL */}
      <link rel="canonical" href={finalUrl} />

      {/* Alternate Languages */}
      <link rel="alternate" hreflang="en" href={finalUrl} />
      <link rel="alternate" hreflang="x-default" href={finalUrl} />

      {/* Schema Markup */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}

      {children}
    </Helmet>
  );
};

export default SEOHead;
