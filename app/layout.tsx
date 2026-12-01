import './globals.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { headers } from 'next/headers'

import AppkitProvider from '@/component/AppkitProvider'
import { SITE_METADATA } from '@/config/app'
import { DOMAIN } from '@/config/x402'

// Social crawlers need absolute image URLs. Prefer an explicit site URL, then
// the deployment URL Vercel injects, and fall back to localhost for dev.

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const headersObj = await headers()
  const cookies = headersObj.get('cookie')

  return (
    <html lang='en'>
      <body>
        <AppkitProvider cookies={cookies}>{children}</AppkitProvider>
      </body>
    </html>
  )
}
