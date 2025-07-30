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
  
  // Minimize webpack stats output and improve chunk loading
  webpack: (config, { dev, isServer }) => {
    if (dev) {
      config.stats = 'errors-warnings'
    }
    
    // Improve chunk loading performance
    config.optimization = {
      ...config.optimization,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          default: false,
          vendors: false,
          // Vendor chunk
          vendor: {
            name: 'vendor',
            chunks: 'all',
            test: /node_modules/,
            priority: 20,
          },
          // Common chunk
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 10,
            reuseExistingChunk: true,
            enforce: true,
          },
        },
      },
    }
    
    return config
  },
  
  // Increase timeout for chunk loading
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
};

module.exports = nextConfig; 