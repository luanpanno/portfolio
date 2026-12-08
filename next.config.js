const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

// Static export: `next build` writes plain HTML to `out/`, which Netlify
// serves from its CDN with no server function. Locales are separate pages
// (`/` and `/pt`); security headers, cache rules and the language redirect
// live in netlify.toml.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    loader: 'custom',
    loaderFile: './src/utils/imageLoader.ts',
    qualities: [70, 72, 75],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  experimental: {
    agentUpgrade: 'security',
  },
};

module.exports = withBundleAnalyzer(nextConfig);
