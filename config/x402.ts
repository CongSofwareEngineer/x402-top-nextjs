import { Address } from 'viem'

import { CHAIN_APP } from './appkit'

export const NETWORK = `eip155:${CHAIN_APP.id}` // Base
export const PAY_TO = '0x9f276af79b2b5de2946a88b0fe2717318f924d7c' as Address
export const DOMAIN = process.env.NEXT_PUBLIC_SITE_URL as string

export const X402_PAID_API_URL = `${DOMAIN}/api/report`

export const PRICES_USD = {
  report: '0.005',
  'send-token': '0.005',
  'send-native': '0.005',
} as const

export const DESCRIPTIONS = {
  report: 'premium agent insight analysis',
  'send-token': 'asset dispatch for autonomous agents',
  'send-native': 'native token dispatch for autonomous agents',
} as const satisfies Record<keyof typeof PRICES_USD, string>
