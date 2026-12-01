import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import { OG_IMAGE, SITE_METADATA } from '@/config/app'

// Shared by opengraph-image and twitter-image: one 1200x630 card rendered at build time.
export const alt = `${SITE_METADATA.title} - ${SITE_METADATA.description}`
export const size = OG_IMAGE.size
export const contentType = OG_IMAGE.contentType

// Path must be a static literal: a dynamic one makes Turbopack trace the whole project into the server bundle.
const logoData = await readFile(join(process.cwd(), 'app', 'icon.png'), 'base64')
const logoSrc = `data:${OG_IMAGE.contentType};base64,${logoData}`

export default function Image() {
  const { colors } = OG_IMAGE

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        backgroundColor: colors.background,
        backgroundImage: `radial-gradient(ellipse 90% 60% at 50% 115%, ${colors.glow} 0%, transparent 70%)`,
      }}
    >
      <img src={logoSrc} width={180} height={180} alt='' />
      <div
        style={{
          marginTop: 40,
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: 4,
          color: colors.title,
        }}
      >
        {SITE_METADATA.title}
      </div>
      <div style={{ marginTop: 16, fontSize: 40, color: colors.description }}>{SITE_METADATA.description}</div>
    </div>,
    { ...size }
  )
}
