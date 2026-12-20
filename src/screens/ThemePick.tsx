import { useState } from 'react'
import { motion } from 'motion/react'
import { Btn, Tag, Tile } from '../components/ui'
import { OutputPreview } from '../components/OutputPreview'
import { samplePhoto } from '../components/samplePhoto'
import { emptyDetails } from '../types'
import { cardById, cardTemplates, collections } from '../themes'

export function ThemePick({
  selected,
  onSelect,
  onNext,
  onBack,
}: {
  selected: string | null
  onSelect: (id: string) => void
  onNext: () => void
  onBack: () => void
}) {
  const initialCollection = selected ? cardById(selected).collectionId : 'all'
  const [activeCollection, setActiveCollection] = useState<string>(initialCollection)
  const photo = samplePhoto(200)

  const visibleCards =
    activeCollection === 'all' ? cardTemplates : cardTemplates.filter((c) => c.collectionId === activeCollection)

  const cols = visibleCards.length <= 3 ? 'grid-cols-3' : visibleCards.length === 4 ? 'grid-cols-4' : 'grid-cols-4'

  return (
    <div className="flex w-full max-w-6xl flex-col items-center">
      <Tag>Pick your trading card ({cardTemplates.length} designs)</Tag>

      {/* Collection Filter Tabs */}
      <div className="mb-5 flex flex-wrap justify-center gap-2">
        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setActiveCollection('all')}
          className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase transition ${
            activeCollection === 'all' ? 'bg-puce text-white shadow' : 'bg-paper text-ink/80 hover:bg-white'
          }`}
        >
          All ({cardTemplates.length})
        </motion.button>
        {collections.map((col) => {
          const count = cardTemplates.filter((c) => c.collectionId === col.id).length
          const active = activeCollection === col.id
          return (
            <motion.button
              key={col.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveCollection(col.id)}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase transition ${
                active ? 'bg-puce text-white shadow' : 'bg-paper text-ink/80 hover:bg-white'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: col.accent }} />
              {col.name} ({count})
            </motion.button>
          )
        })}
      </div>

      {/* Scrollable Card Grid */}
      {/* Generous padding so the selected tile's 8px ring, lift/scale and ✓ badge never get clipped by the scroll box */}
      <div className={`grid max-h-[58vh] w-full gap-7 overflow-y-auto px-9 pt-12 pb-10 ${cols}`}>
        {visibleCards.map((card, i) => {
          const on = card.id === selected
          const previewDetails = {
            ...emptyDetails(),
            name: card.layout === 'pokemon' ? 'Your Name' : 'YOUR NAME',
            type: card.defaultPokeType ?? 'electric',
            ability1Type: card.defaultPokeType ?? 'electric',
            ability2Type: 'normal' as const,
          }
          return (
            <Tile key={card.id} index={i % 8} selected={on} onClick={() => onSelect(card.id)} className="flex flex-col items-center gap-2.5 p-3.5">
              <OutputPreview theme={card} photo={photo} details={previewDetails} maxW={195} maxH={273} art="thumb" className="shadow-md" />
              <div className="text-center font-mono text-sm leading-tight font-bold uppercase">{card.name}</div>
              <div className="text-center text-xs text-ink/65">{card.tagline}</div>
            </Tile>
          )
        })}
      </div>

      <div className="mt-6 flex w-full justify-between">
        <Btn kind="plain" onClick={onBack}>
          ◀ Back
        </Btn>
        <Btn onClick={onNext} disabled={!selected}>
          Next ▶
        </Btn>
      </div>
    </div>
  )
}
