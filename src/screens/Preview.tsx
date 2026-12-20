import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Btn, Tag } from '../components/ui'
import { OutputPreview } from '../components/OutputPreview'
import { QrDownload } from '../components/QrDownload'
import { compose5RSheet, downloadImage, printImage, renderPng, shareCardForQr } from '../print/output'
import { collectionById, type CardTemplate } from '../themes'
import { CARD, PRINT_5R, type Details } from '../types'

export function Preview({
  theme,
  photo,
  details,
  cardId,
  onPrinted,
  onBack,
  onShareReady,
}: {
  theme: CardTemplate
  photo: string
  details: Details
  cardId: string
  onPrinted: () => void
  onBack: () => void
  onShareReady?: (url: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const [cardPng, setCardPng] = useState<string | null>(null)
  const [qrUrl, setQrUrl] = useState<string | null>(null)
  const [qrLoading, setQrLoading] = useState(true)
  const [qrError, setQrError] = useState<string | null>(null)
  const col = collectionById(theme.collectionId)
  const filename = `card-${theme.id}-${cardId}.png`

  // Render the 300 DPI card once on mount and publish it to the local server for QR phone download.
  useEffect(() => {
    let alive = true
    setQrLoading(true)
    setQrError(null)
    const timer = setTimeout(async () => {
      if (!ref.current) return
      try {
        const png = await renderPng(ref.current, CARD.w, CARD.h)
        if (!alive) return
        setCardPng(png)
        const url = await shareCardForQr(`${theme.id}-${cardId}`, filename, png)
        if (!alive) return
        setQrUrl(url)
        onShareReady?.(url)
      } catch {
        if (alive) setQrError('Use Save PNG below')
      } finally {
        if (alive) setQrLoading(false)
      }
    }, 250)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [theme.id, cardId, filename, photo, details])

  const ensureCardPng = async () => {
    if (cardPng) return cardPng
    const png = await renderPng(ref.current!, CARD.w, CARD.h)
    setCardPng(png)
    return png
  }

  const print5R = async () => {
    setBusy(true)
    try {
      const png = await ensureCardPng()
      const sheet5R = await compose5RSheet(png)
      printImage(sheet5R, PRINT_5R.pageCss)
      onPrinted()
    } finally {
      setBusy(false)
    }
  }

  const saveCard = async () => {
    setBusy(true)
    try {
      downloadImage(await ensureCardPng(), filename)
    } finally {
      setBusy(false)
    }
  }

  const save5RSheet = async () => {
    setBusy(true)
    try {
      const png = await ensureCardPng()
      const sheet5R = await compose5RSheet(png)
      downloadImage(sheet5R, `5R-2up-${theme.id}-${cardId}.png`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex w-full max-w-6xl flex-col items-center">
      <Tag>This is exactly what prints</Tag>
      <div className="flex w-full items-center justify-center gap-10">
        <motion.div
          initial={{ opacity: 0, y: 60, rotate: -6, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 16 }}
          whileHover={{ rotate: 1.5, scale: 1.03 }}
        >
          <OutputPreview ref={ref} theme={theme} photo={photo} details={details} maxW={390} maxH={546} className="shadow-2xl" />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex flex-col gap-4">
          <div className="font-mono text-sm leading-relaxed text-ink/75">
            <div className="font-bold text-ink">
              {col.name} · {theme.name}
            </div>
            <div>{PRINT_5R.label}</div>
            <div className="text-xs text-ink/60">
              Each card: 2.5 × 3.5 in ({CARD.w} × {CARD.h} px at 300 DPI)
            </div>
          </div>

          <Btn big onClick={print5R} disabled={busy}>
            {busy ? 'Preparing 5R…' : '🖨 Print 5R (2 copies)'}
          </Btn>

          <div className="grid grid-cols-2 gap-3">
            <Btn kind="steel" onClick={saveCard} disabled={busy}>
              Save Card
            </Btn>
            <Btn kind="plain" onClick={save5RSheet} disabled={busy}>
              Save 5R Sheet
            </Btn>
          </div>

          <Btn kind="plain" onClick={onBack} disabled={busy}>
            ◀ Back
          </Btn>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <QrDownload url={qrUrl} loading={qrLoading} error={qrError} size={172} />
        </motion.div>
      </div>
    </div>
  )
}
