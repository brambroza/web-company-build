
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useLanguage } from '@/contexts/LanguageContext';

const SEO = ({ 
  defaultTitle = "S.A. Tech & Supply", 
  defaultDescription = "Professional CNC Machine Services" 
}) => {
  const location = useLocation();
  const { language } = useLanguage();
  const [seoData, setSeoData] = useState({
    meta_title: defaultTitle,
    meta_description: defaultDescription,
    keywords: '',
    og_title: defaultTitle,
    og_description: defaultDescription,
    og_image: '',
    og_type: 'website',
    schema_type: '',
    schema_data: {}
  });

  useEffect(() => {
    const fetchSEO = async () => {
      // Normalize path (remove trailing slash unless it's root)
      let path = location.pathname;
      if (path.length > 1 && path.endsWith('/')) {
        path = path.slice(0, -1);
      }

      try {
        const { data, error } = await supabase
          .from('seo_settings')
          .select('*')
          .eq('page_path', path)
          .single();

        if (data) {
          // Append language suffix for localized titles
          const langSuffix = language === 'th' ? ' | เอส.เอ. เทค' : language === 'jp' ? ' | S.A. Tech (JP)' : '';
          
          setSeoData({
            meta_title: (data.meta_title || defaultTitle) + langSuffix,
            meta_description: data.meta_description || defaultDescription,
            keywords: data.keywords || '',
            og_title: (data.og_title || data.meta_title || defaultTitle) + langSuffix,
            og_description: data.og_description || data.meta_description || defaultDescription,
            og_image: data.og_image || '',
            og_type: data.og_type || 'website',
            schema_type: data.schema_type,
            schema_data: data.schema_data || {}
          });
        }
      } catch (err) {
        console.error("Error fetching SEO settings:", err);
      }
    };

    fetchSEO();
  }, [location.pathname, defaultTitle, defaultDescription, language]);

  // Construct JSON-LD schema
  let schemaScript = null;
  if (seoData.schema_type && seoData.schema_data) {
    const schema = {
      "@context": "https://schema.org",
      "@type": seoData.schema_type,
      "inLanguage": language,
      ...seoData.schema_data
    };
    schemaScript = JSON.stringify(schema);
  }

  const currentUrl = window.location.origin + location.pathname;

  return (
    <Helmet htmlAttributes={{ lang: language }}>
      {/* Standard Metadata */}
      <title>{seoData.meta_title}</title>
      <meta name="description" content={seoData.meta_description} />
      {seoData.keywords && <meta name="keywords" content={seoData.keywords} />}

      {/* Language Alternates */}
      <link rel="alternate" href={currentUrl} hreflang="en" />
      <link rel="alternate" href={currentUrl} hreflang="th" />
      <link rel="alternate" href={currentUrl} hreflang="ja" />
      <link rel="alternate" href={currentUrl} hreflang="x-default" />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:site_name" content="S.A. Tech & Supply" />
      <meta property="og:type" content={seoData.og_type} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={seoData.og_title} />
      <meta property="og:description" content={seoData.og_description} />
      <meta property="og:locale" content={language === 'th' ? 'th_TH' : language === 'jp' ? 'ja_JP' : 'en_US'} />
      {seoData.og_image && <meta property="og:image" content={seoData.og_image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={seoData.og_title} />
      <meta name="twitter:description" content={seoData.og_description} />
      {seoData.og_image && <meta name="twitter:image" content={seoData.og_image} />}

      {/* Structured Data */}
      {schemaScript && (
        <script type="application/ld+json">
          {schemaScript}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
