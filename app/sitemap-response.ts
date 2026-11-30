const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://onbridge.asia/</loc></url>
</urlset>
`;

export function sitemapResponse(request: Request, head = false): Response {
  console.info('onbridge_sitemap_response', JSON.stringify({
    path: new URL(request.url).pathname,
    method: request.method,
    userAgent: request.headers.get('user-agent'),
    status: 200,
  }));
  return new Response(head ? null : xml, { status: 200, headers: {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Onbridge-Sitemap': 'server-v2',
  }});
}
