import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  webpack(cfg) {
    cfg.module.rules.push({ test: /\.(frag|vert)$/, type: 'asset/source' });
    return cfg;
  },
};

export default config;
