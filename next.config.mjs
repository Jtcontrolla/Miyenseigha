/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Remote hosts for supplementary imagery (Unsplash) — prefer local copies in /public.
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  transpilePackages: ['three'],
};

export default nextConfig;
