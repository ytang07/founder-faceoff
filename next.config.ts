import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'https',
        hostname: 'media.licdn.com',
      },
      // Add pattern for Notion images (assuming S3 bucket)
      {
        protocol: 'https',
        hostname: 's3.us-west-2.amazonaws.com',
        pathname: '/secure.notion.so/**', // Adjust pathname if necessary based on actual Notion URLs
      },
    ],
  },
};

export default nextConfig;
