import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    experimental: {
        serverActions: {
            bodySizeLimit: '100mb', // Increase this to handle PDFs and high-res images
        },
    },
};

export default nextConfig;