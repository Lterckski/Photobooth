import { motion } from 'motion/react'
import { config } from '../config'
import { Btn, Panel, Shell } from '../components/ui'
import { OutputPreview } from '../components/OutputPreview'
import { samplePhoto } from '../components/samplePhoto'
import { emptyDetails, type Details } from '../types'
import { cardArt, cardById, cardTemplates, collections } from '../themes'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { type: 'spring' as const, stiffness: 260, damping: 20, delay },
})

interface HeroCardSpec {
  cardId: string
  hue: number
  details: Details
  className: string
  maxW: number
  maxH: number
  rotate: number
  enterX: number
  enterY: number
  delay: number
  floatAmp: number
  floatDur: number
}

const heroCards: HeroCardSpec[] = [
  // Back row (Retro & Cozy, Pop Trio, Sinulog 2027)
  {
    cardId: 'retro-gamer',
    hue: 165,
    details: { ...emptyDetails(), name: 'ALEX' },
    className: 'top-2 left-0 z-10',
    maxW: 200,
    maxH: 280,
    rotate: -13,
    enterX: -60,
    enterY: -120,
    delay: 0.04,
    floatAmp: -8,
    floatDur: 4.3,
  },
  {
    cardId: 'pop-leader',
    hue: 335,
    details: { ...emptyDetails(), name: 'CHLOE' },
    className: 'top-0 left-1/2 -translate-x-1/2 z-10',
    maxW: 200,
    maxH: 280,
    rotate: 2,
    enterX: 0,
    enterY: -150,
    delay: 0.1,
    floatAmp: -11,
    floatDur: 3.9,
  },
  {
    cardId: 'sinulog-pit-senyor',
    hue: 350,
    details: { ...emptyDetails(), name: 'LUNA' },
    className: 'top-2 right-0 z-10',
    maxW: 200,
    maxH: 280,
    rotate: 13,
    enterX: 60,
    enterY: -120,
    delay: 0.16,
    floatAmp: -9,
    floatDur: 4.5,
  },
  // Front row (Career, Dynamic Duos, Elemental)
  {
    cardId: 'career-engineer',
    hue: 215,
    details: { ...emptyDetails(), name: 'HAROLD' },
    className: 'bottom-2 left-3 z-20',
    maxW: 210,
    maxH: 294,
    rotate: -8,
    enterX: -90,
    enterY: 110,
    delay: 0.22,
    floatAmp: 8,
    floatDur: 4.1,
  },
  {
    cardId: 'duos-bestie',
    hue: 200,
    details: { ...emptyDetails(), name: 'MAYA' },
    className: 'bottom-2 right-3 z-20',
    maxW: 210,
    maxH: 294,
    rotate: 8,
    enterX: 90,
    enterY: 110,
    delay: 0.28,
    floatAmp: 9,
    floatDur: 3.7,
  },
  {
    cardId: 'pokemon-fire',
    hue: 210,
    details: { ...emptyDetails(), name: 'Franco', type: 'fire', ability1Type: 'fire', ability2Type: 'normal' },
    className: 'bottom-0 left-1/2 -translate-x-1/2 z-30',
    maxW: 220,
    maxH: 308,
    rotate: -1,
    enterX: 0,
    enterY: 130,
    delay: 0.34,
    floatAmp: 10,
    floatDur: 3.4,
  },
]

export function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <Shell>
      <div className="flex w-full max-w-6xl cursor-pointer items-center justify-between gap-10" onClick={onStart}>
        <div className="flex max-w-md flex-col items-start gap-5">
          <Panel className="-rotate-1">
            <p className="font-mono text-lg leading-relaxed font-bold tracking-wide uppercase">
              Turn your photo into your own trading card, across {cardTemplates.length} custom designs!
            </p>
          </Panel>
          <motion.div {...rise(0.15)} whileHover={{ rotate: -2, scale: 1.05 }} className="bg-puce px-6 py-3 font-mono text-xl font-bold text-white">
            Only for {config.priceLabel}!
          </motion.div>
          <motion.div {...rise(0.25)}>
            <motion.div animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
              <Btn big>Tap to start ▶</Btn>
            </motion.div>
          </motion.div>
          <motion.div {...rise(0.35)} className="mt-2 font-mono text-sm font-bold tracking-widest text-ink/70 uppercase">
            {collections.length} collections included
          </motion.div>
          <div className="grid grid-cols-3 gap-2.5">
            {collections.map((col, i) => {
              const card = cardById(col.previewCardId)
              return (
                <motion.div
                  key={col.id}
                  {...rise(0.38 + i * 0.06)}
                  whileHover={{ y: -6, rotate: i % 2 ? 3 : -3, scale: 1.06 }}
                  className="flex items-center gap-2 rounded-lg bg-paper px-2.5 py-2 shadow"
                >
                  <img src={cardArt(card, 'thumb')} alt={col.name} className="h-11 w-8 shrink-0 rounded object-cover shadow-sm" />
                  <div className="font-mono text-[10px] leading-tight font-bold uppercase">{col.name}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
        <div className="relative h-[560px] w-[610px] shrink-0">
          {heroCards.map((hc) => (
            <motion.div
              key={hc.cardId}
              className={`absolute rounded-[14px] shadow-2xl ${hc.className}`}
              initial={{ opacity: 0, x: hc.enterX, y: hc.enterY, rotate: hc.rotate * 1.8 }}
              animate={{ opacity: 1, x: 0, y: [0, hc.floatAmp, 0], rotate: hc.rotate }}
              whileHover={{ scale: 1.06, zIndex: 40 }}
              transition={{
                opacity: { duration: 0.35, delay: hc.delay },
                x: { type: 'spring', stiffness: 90, damping: 14, delay: hc.delay },
                rotate: { type: 'spring', stiffness: 85, damping: 12, delay: hc.delay },
                y: { repeat: Infinity, duration: hc.floatDur, ease: 'easeInOut', delay: hc.delay },
              }}
            >
              <OutputPreview theme={cardById(hc.cardId)} photo={samplePhoto(hc.hue)} details={hc.details} maxW={hc.maxW} maxH={hc.maxH} art="thumb" />
            </motion.div>
          ))}
        </div>
      </div>
    </Shell>
  )
}
