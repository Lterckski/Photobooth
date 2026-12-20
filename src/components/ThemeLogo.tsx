import type { CSSProperties, ReactNode } from 'react'
import type { CardTemplate } from '../themes'

// Legacy fallback helper kept for compatibility; cards are now logo-free print templates.
export function ThemeLogo({ theme, fallback, style }: { theme: CardTemplate; height?: number; fallback?: ReactNode; style?: CSSProperties; plain?: boolean }) {
  return <div style={style}>{fallback ?? theme.name}</div>
}
