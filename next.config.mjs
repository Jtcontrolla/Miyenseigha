/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // WebP only: AVIF is noticeably slower to generate on first request, which delayed images.
    formats: ['image/webp'],
    // Keep optimized images cached for 30 days instead of regenerating them.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Remote hosts for supplementary imagery (Unsplash) — prefer local copies in /public.
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async headers() {
    return [
      {
        // Site images: browsers reuse them for a week, refreshing in the background after.
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }],
      },
      {
        // CV: the link carries a ?v= fingerprint that changes with the file, so it can be cached long.
        source: '/cv/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  transpilePackages: ['three'],
};

export default nextConfig;
