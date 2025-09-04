const nextConfig = {
  // Simple Next.js configuration for shell orchestrator
  outputFileTracingRoot: process.cwd(),
  experimental: {
    optimizePackageImports: ['react', 'react-dom'],
  },
};

export default nextConfig;
