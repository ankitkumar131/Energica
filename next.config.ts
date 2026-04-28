import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* ✅ FIX: Hostinger par page refresh (403 Forbidden) error solve karne ke liye */
    trailingSlash: true,
    
    /* ✅ FIX: AVIF image warning ignore karne aur static build chalane ke liye */
    images: {
        unoptimized: true,
    },

    /* ✅ SEO: Redirect all versions to main domain (https://energicasustainfoundation.com) */
    async redirects() {
        return [
            // Redirect non-www to www
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'energicasustainfoundation.com',
                    },
                ],
                destination: 'https://www.energicasustainfoundation.com/:path*',
                permanent: true,
            },
            // Redirect HTTP to HTTPS (for non-www)
            {
                source: '/:path*',
                has: [
                    {
                        type: 'header',
                        key: 'x-forwarded-proto',
                        value: 'http',
                    },
                ],
                destination: 'https://energicasustainfoundation.com/:path*',
                permanent: true,
            },
        ];
    },
};

export default nextConfig;