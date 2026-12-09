/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    // AI Classes moved from the generic module page to its own route tree.
    return [{ source: '/modules/ai-classes', destination: '/classes', permanent: false }];
  },
};
export default nextConfig;
