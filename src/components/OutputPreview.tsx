import { forwardRef } from 'react'
import { TradingCard } from '../print/TradingCard'
import type { CardArtSize, CardTemplate } from '../themes'
import { CARD, type Details } from '../types'
import { Scaled } from './Scaled'

interface Props {
  theme: CardTemplate
  photo: string
  details: Details
  maxW: number
  maxH: number
  className?: string
  art?: CardArtSize
}

// The trading card at its real 300 DPI size, scaled down to fit the screen.
export const OutputPreview = forwardRef<HTMLDivElement, Props>(({ theme, photo, details, maxW, maxH, className, art }, ref) => (
  <Scaled ref={ref} w={CARD.w} h={CARD.h} maxW={maxW} maxH={maxH} className={className}>
    <TradingCard theme={theme} photo={photo} details={details} art={art} />
  </Scaled>
))
