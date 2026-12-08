import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Members upload an image with a vault entry (up to 8 MB, see src/content/vault.ts).
    serverActions: { bodySizeLimit: '10mb' },
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
