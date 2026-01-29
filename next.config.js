import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  trailingSlash: true,
  // Prevent Next from inferring a parent directory as the workspace root when
  // multiple lockfiles exist on disk (can break app/pages detection).
  outputFileTracingRoot: new URL('.', import.meta.url).pathname,
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      '@assets': path.join(process.cwd(), 'attached_assets'),
    };
    return config;
  },
};

export default nextConfig;
