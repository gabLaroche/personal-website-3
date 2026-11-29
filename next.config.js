/* eslint-disable */

// Content Security Policy. Everything is served from this origin except:
// - Umami analytics (script from cloud.umami.is, events to cloud.umami.is or gateway.umami.is)
// - project screenshots and photos from the Contentful Images API
// Inline styles are allowed because React `style` props (tilts, colours) need them.
// Not sent in `next dev`, whose hot reloading relies on eval().
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' https://cloud.umami.is",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.ctfassets.net",
  "font-src 'self'",
  "connect-src 'self' https://cloud.umami.is https://gateway.umami.is",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }]
    : []),
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
];

module.exports = {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },

  i18n: {
    locales: ['en-CA', 'en', 'fr'],
    defaultLocale: 'en-CA',
  },

  async redirects() {
    return [
      {
        source: '/ie11-death-countdown',
        destination: 'https://death-to-ie11.com/',
        permanent: true,
      },
    ]
  },
}
