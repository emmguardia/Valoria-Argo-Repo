import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
  image?: string;
  /** Pages de compte et page introuvable : hors de Google. */
  noindex?: boolean;
}

const SITE_URL = 'https://valoria.zenixweb.fr';
const DEFAULT_IMAGE = '/images/icon.png';
const ORG_NAME = 'Valoria Realm';
const TWITTER_SITE = '@valoriarealm';

export default function SEO({ title, description, keywords, url, image = DEFAULT_IMAGE, noindex = false }: SEOProps) {
  const fullTitle = title.includes('Valoria') ? title : `${title} | Valoria Realm`;
  const fullUrl = url ? `${SITE_URL}${url}` : SITE_URL;
  const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORG_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}${DEFAULT_IMAGE}`,
    sameAs: ['https://discord.gg/Dvh7Pm53Yd'],
  };
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ORG_NAME,
    url: SITE_URL,
    inLanguage: 'fr-FR',
  };

  // Les balises écrites au build (scripts/prerender-head.mjs) servent au premier
  // chargement. Dès que ce composant pose les siennes, on les retire, sinon la
  // page en porte deux jeux. Le titre reste, pour les pages sans ce composant.
  useEffect(() => {
    document.querySelectorAll('[data-seo-static]:not(title)').forEach((tag) => tag.remove());
  }, []);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large'} />
      {!noindex && <link rel="canonical" href={fullUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="Valoria Realm" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={TWITTER_SITE} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {/* JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
    </Helmet>
  );
}
