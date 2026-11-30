import { sitemapResponse } from '../sitemap-response';
export const dynamic = 'force-dynamic';
export function GET(request: Request) { return sitemapResponse(request); }
export function HEAD(request: Request) { return sitemapResponse(request, true); }
