function generateSiteMap(baseUrl) {
  const pages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.85', changefreq: 'monthly' },
    { path: '/products', priority: '0.95', changefreq: 'weekly' },
    { path: '/contact', priority: '0.85', changefreq: 'monthly' },
  ];

  const today = new Date().toISOString().split('T')[0];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ({ path, priority, changefreq }) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
}

export default function SiteMap() {}

export function getServerSideProps({ req, res }) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers.host || 'dov.com.tr';
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || `${proto}://${host}`;
  const sitemap = generateSiteMap(baseUrl);

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=43200');
  res.write(sitemap);
  res.end();
  return { props: {} };
}
