import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  jsonLd?: object | object[];
  canonicalUrl?: string;
}

const SEOHead = ({
  title,
  description,
  keywords,
  ogImage = "/logo1.png",
  jsonLd,
  canonicalUrl,
}: SEOHeadProps) => {
  const location = useLocation();
  const { i18n } = useTranslation();
  const currentLang = i18n.language || "es";
  const baseUrl = "https://innersoulbright.com";
  
  // Build canonical URL
  const fullCanonicalUrl = canonicalUrl || `${baseUrl}${location.pathname}`;
  
  // Build alternate language URLs
  const languages = ["es", "en", "fr", "de", "pt"];
  const alternateUrls = languages.map((lang) => ({
    hreflang: lang,
    href: `${baseUrl}${location.pathname}`,
  }));

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={fullCanonicalUrl} />
      
      {/* Language Alternates */}
      {alternateUrls.map(({ hreflang, href }) => (
        <link key={hreflang} rel="alternate" hrefLang={hreflang} href={href} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={fullCanonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${baseUrl}${ogImage}`} />
      <meta property="og:locale" content={currentLang === "es" ? "es_ES" : currentLang === "en" ? "en_US" : currentLang === "fr" ? "fr_FR" : currentLang === "de" ? "de_DE" : "pt_BR"} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${baseUrl}${ogImage}`} />
      
      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd], null, 0)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;