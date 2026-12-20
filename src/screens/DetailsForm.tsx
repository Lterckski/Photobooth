import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { config } from '../config'
import { Btn, Panel, Tag } from '../components/ui'
import { OutputPreview } from '../components/OutputPreview'
import { samplePhoto } from '../components/samplePhoto'
import { TypeIcon, typeNames } from '../components/TypeIcon'
import { collectionById, type CardTemplate } from '../themes'
import type { Details, PokeType } from '../types'

function TypePicker({ value, onChange }: { value: PokeType; onChange: (t: PokeType) => void }) {
  return (
    <div className="grid grid-cols-9 gap-1.5">
      {typeNames.map((t) => (
        <motion.button
          key={t}
          type="button"
          title={t}
          onClick={() => onChange(t)}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center justify-self-center rounded-full transition ${value === t ? 'ring-4 ring-hunyadi' : 'opacity-60 hover:opacity-100'}`}
        >
          <TypeIcon type={t} size={32} />
        </motion.button>
      ))}
    </div>
  )
}

export function DetailsForm({
  theme,
  details,
  onChange,
  onNext,
  onBack,
}: {
  theme: CardTemplate
  details: Details
  onChange: (d: Details) => void
  onNext: () => void
  onBack: () => void
}) {
  const poke = theme.layout === 'pokemon'
  const col = collectionById(theme.collectionId)
  const set = (patch: Partial<Details>) => onChange({ ...details, ...patch })
  const row = (label: string, input: ReactNode, hint?: string) => (
    <div className="grid grid-cols-[150px_1fr] items-start gap-4">
      <div className="bg-vanilla py-2.5 text-center font-mono text-xs font-bold tracking-widest uppercase">{label}</div>
      <div>
        {input}
        {hint && <div className="mt-1 text-right font-mono text-xs text-ink/50">{hint}</div>}
      </div>
    </div>
  )
  const inputCls =
    'w-full rounded bg-ink/10 px-4 py-2.5 font-mono text-lg outline-none transition-all duration-200 hover:bg-ink/15 focus:scale-[1.01] focus:bg-white focus:ring-4 focus:ring-hunyadi'
  const text = (key: 'name' | 'description' | 'ability1' | 'ability2', max: number, placeholder: string) => (
    <input className={inputCls} value={details[key]} maxLength={max} placeholder={placeholder} onChange={(e) => set({ [key]: e.target.value } as Partial<Details>)} />
  )

  return (
    <div className="flex w-full max-w-6xl flex-col items-center">
      <Tag>
        {col.name} · {theme.name}: your details
      </Tag>
      <div className="flex w-full items-start justify-center gap-8">
        <Panel className="flex flex-1 flex-col gap-3.5">
          <p className="text-sm text-ink/70">This appears live on your card. We don't keep it after printing.</p>
          {row('Name', text('name', config.nameMax, 'e.g. Franco'), `${details.name.length}/${config.nameMax}`)}
          {row('Description', text('description', config.descriptionMax, theme.descSlot.sample), `${details.description.length}/${config.descriptionMax}`)}
          {poke && (
            <>
              {row('Your type', <TypePicker value={details.type} onChange={(t) => set({ type: t })} />)}
              {row(
                'Ability 1',
                <div className="flex flex-col gap-2">
                  {text('ability1', config.abilityMax, theme.poke?.ab1.sample || 'e.g. Blaze Pose')}
                  <TypePicker value={details.ability1Type} onChange={(t) => set({ ability1Type: t })} />
                </div>,
                `${details.ability1.length}/${config.abilityMax}`,
              )}
              {row(
                'Ability 2',
                <div className="flex flex-col gap-2">
                  {text('ability2', config.abilityMax, theme.poke?.ab2.sample || 'e.g. Quick Pose')}
                  <TypePicker value={details.ability2Type} onChange={(t) => set({ ability2Type: t })} />
                </div>,
                `${details.ability2.length}/${config.abilityMax}`,
              )}
            </>
          )}
          <div className="mt-2 flex justify-between">
            <Btn kind="plain" onClick={onBack}>
              ◀ Back
            </Btn>
            <Btn onClick={onNext} disabled={!details.name.trim()}>
              Next ▶
            </Btn>
          </div>
        </Panel>

        {/* Live Card Preview */}
        <div className="hidden shrink-0 flex-col items-center gap-2 lg:flex">
          <OutputPreview theme={theme} photo={samplePhoto(200)} details={details} maxW={300} maxH={420} className="shadow-2xl" />
          <div className="font-mono text-xs tracking-wider text-ink/60 uppercase">Live card preview</div>
        </div>
      </div>
    </div>
  )
}
