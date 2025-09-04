const nextConfig = {
  // Simple Next.js configuration without Module Federation
  outputFileTracingRoot: process.cwd(),
  experimental: {
    optimizePackageImports: ['react', 'react-dom'],
  },
};

export default nextConfig;
