/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@radix-ui/react-icons"],
  
  // Reduce compilation logs
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
  
  // Minimize webpack stats output
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      config.stats = 'errors-warnings'
    }
    return config
  },
};

module.exports = nextConfig; 