/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const isGitHubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  ...(isGitHubPages ? { output: 'export' } : {}),
  trailingSlash: true,
  basePath,
  images: { unoptimized: true, remotePatterns: [{ protocol: 'https', hostname: '**' }] },
};

export default nextConfig;
