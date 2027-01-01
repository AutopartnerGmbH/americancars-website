/** @type {import('next').NextConfig} */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com https://connect.facebook.net",
  "frame-src https://www.google.com https://www.youtube-nocookie.com https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          // Zunächst nur Berichtsmodus: blockiert nichts, zeigt aber Verstöße in der Browser-Konsole.
          { key: 'Content-Security-Policy-Report-Only', value: csp },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/fahrzeugangebote', destination: '/fahrzeuge', permanent: true },
      { source: '/fahrzeugueberblick', destination: '/fahrzeuge', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/startseite', destination: '/', permanent: true },
      { source: '/fahrzeugangebot', destination: '/fahrzeuge', permanent: true },
      { source: '/tipps-hinweise', destination: '/blog', permanent: true },
      { source: '/unfallautos-aus-den-usa', destination: '/title-arten-usa-erklaert', permanent: true },
      { source: '/fahrzeugangebote/ford/mustang/:path*', destination: '/modelle/ford-mustang', permanent: true },
      { source: '/fahrzeugangebote/:path+', destination: '/fahrzeuge', permanent: true },
      { source: '/:path*', has: [{ type: 'host', value: 'auto.americancars.de' }], destination: 'https://www.americancars.de/modelle/chrysler-pacifica', permanent: true },
      { source: '/ford-bronco', destination: '/fahrzeuge/marke/ford', permanent: true },
      { source: '/blog-einzelseiten-layout/chrysler-pacifica', destination: '/modelle/chrysler-pacifica', permanent: true },
    ];
  },
};
export default nextConfig;
