/** @type {import('next').NextConfig} */
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

// Parse the Strapi URL to extract hostname, port, and protocol
const strapiUrl = new URL(STRAPI_URL);
const strapiHostname = strapiUrl.hostname;
const strapiPort = strapiUrl.port || (strapiUrl.protocol === 'https:' ? '443' : '80');
const strapiProtocol = strapiUrl.protocol.replace(':', '');

const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: strapiProtocol,
        hostname: strapiHostname,
        ...(strapiPort !== '80' && strapiPort !== '443' && { port: strapiPort }),
        pathname: '/uploads/**',
      },
      // Also allow localhost:1337 explicitly for development
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/uploads/**',
      },
    ],
  },
};

export default nextConfig;
