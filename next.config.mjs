/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The preview environment proxies the app on a per-session host.
  // Allowing all dev origins keeps the live preview (and localhost) working.
  allowedDevOrigins: ['*'],
};

export default nextConfig;
