import { Helmet } from 'react-helmet-async';
import { seoConfig, getSchemaMarkup } from '../config/seoConfig';

const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  schemaType,
  schemaData,
  noindex = false,
}) => {
  const siteUrl = seoConfig.site.url;
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
  const ogImage = image || seoConfig.site.image;

  const schema = schemaType ? getSchemaMarkup(schemaType, schemaData) : null;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title || seoConfig.site.name}</title>
      <meta name="description" content={description || seoConfig.site.description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="charset" content="utf-8" />
      <meta name="language" content="English" />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
      <meta name="author" content={seoConfig.site.name} />
      <meta name="theme-color" content="#0F1C2E" />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title || seoConfig.site.name} />
      <meta property="og:description" content={description || seoConfig.site.description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={seoConfig.site.name} />
      <meta property="og:locale" content="en_AE" />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={title || seoConfig.site.name} />
      <meta name="twitter:description" content={description || seoConfig.site.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content={seoConfig.site.twitterHandle} />

      {/* Additional SEO Meta Tags */}
      <meta name="revisit-after" content="7 days" />
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta name="copyright" content={seoConfig.site.name} />
      <meta name="contact" content={seoConfig.site.phone} />

      {/* Mobile App Meta Tags */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="R A Interior" />
      <meta name="application-name" content={seoConfig.site.name} />
      <meta name="mobile-web-app-capable" content="yes" />

      {/* Schema Markup */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}

      {/* Preconnect for Performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
    </Helmet>
  );
};

export default SEO;
