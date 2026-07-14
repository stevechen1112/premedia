import { Helmet } from 'react-helmet-async';
import { absoluteUrl } from '@/lib/absoluteUrl';

export default function SeoHead({
  title,
  description,
  path,
  image,
  type = 'website',
  noindex = false,
  jsonLd,
}) {
  const pageUrl = absoluteUrl(path || '/');
  const ogImage = image ? absoluteUrl(image) : undefined;

  return (
    <Helmet>
      <title>{title}</title>
      {description ? <meta name="description" content={description} /> : null}
      <link rel="canonical" href={pageUrl} />
      {noindex ? <meta name="robots" content="noindex,nofollow" /> : null}
      <meta property="og:title" content={title} />
      {description ? <meta property="og:description" content={description} /> : null}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:site_name" content="PRE MEDIA 未來序" />
      {ogImage ? <meta property="og:image" content={ogImage} /> : null}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description ? <meta name="twitter:description" content={description} /> : null}
      {ogImage ? <meta name="twitter:image" content={ogImage} /> : null}
      {jsonLd ? (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      ) : null}
    </Helmet>
  );
}
