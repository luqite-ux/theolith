/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-c7a22068052144a5805830c30d280128.r2.dev',
        pathname: '/site-assets/theolith/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/products/upvc-transparent-tinted-fittings',
        destination: '/products/upvc-non-transparent-rigid-fittings',
        permanent: true,
      },
      {
        source: '/products/cazn-window-profile-edge-banding',
        destination: '/products/cazn-pipes-fittings',
        permanent: true,
      },
      {
        source: '/products/cazn-sheets-wpc-spc-boards',
        destination: '/products/cazn-pipes-fittings',
        permanent: true,
      },
      {
        source: '/products/cazn-wires-cables',
        destination: '/products/cazn-pipes-fittings',
        permanent: true,
      },
      {
        source: '/products/tl-lubricants-slip-agents',
        destination: '/products',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com')
      .trim()
      .replace(/[\r\n]/g, '')
      .replace(/\/$/, '')
    return {
      afterFiles: [
        { source: '/admin', destination: `${adminUrl}/admin` },
        { source: '/admin/:path*', destination: `${adminUrl}/admin/:path*` },
        { source: '/api/admin/:path*', destination: `${adminUrl}/api/admin/:path*` },
        { source: '/api/content/:path*', destination: `${adminUrl}/api/content/:path*` },
        { source: '/api/translate', destination: `${adminUrl}/api/translate` },
        { source: '/api/seo/:path*', destination: `${adminUrl}/api/seo/:path*` },
        { source: '/api/upload/:path*', destination: `${adminUrl}/api/upload/:path*` },
        { source: '/api/public/:path*', destination: `${adminUrl}/api/public/:path*` },
      ],
    }
  },
}

export default nextConfig
