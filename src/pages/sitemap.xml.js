import { routes } from '../helpers/content.mjs'
export function GET() {
  const origin = (process.env.URL || 'https://youmightnotneed.com')
    .replace('http://', 'https://')
    .replace(/\/$/, '')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes
      .map(
        route =>
          `<url><loc>${origin}/${route === 'index' ? '' : route}</loc></url>`
      )
      .join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } }
  )
}
