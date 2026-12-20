import { toPng } from 'html-to-image'
import { CARD, PRINT_5R } from '../types'

// Renders a print layout node to a PNG at its native 300 DPI pixel size.
export async function renderPng(node: HTMLElement, w: number, h: number) {
  // Run twice: the first pass warms the font and image cache (a known html-to-image quirk, mostly in Safari).
  await toPng(node, { width: w, height: h, pixelRatio: 1, cacheBust: true })
  return toPng(node, { width: w, height: h, pixelRatio: 1, cacheBust: true })
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

// Composes 2 copies of the 2.5 x 3.5 in (750 x 1050) trading card side-by-side
// onto a 5R landscape photo sheet (7 x 5 in = 2100 x 1500 px at 300 DPI) with subtle trim marks.
export async function compose5RSheet(cardDataUrl: string): Promise<string> {
  const canvas = document.createElement('canvas')
  canvas.width = PRINT_5R.w
  canvas.height = PRINT_5R.h
  const ctx = canvas.getContext('2d')!

  // Clean white photo paper background
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const cardImg = await loadImage(cardDataUrl)
  const totalW = CARD.w * PRINT_5R.copies + PRINT_5R.gap * (PRINT_5R.copies - 1)
  const startX = Math.round((PRINT_5R.w - totalW) / 2)
  const startY = Math.round((PRINT_5R.h - CARD.h) / 2)

  // Draw 2 copies side-by-side
  for (let i = 0; i < PRINT_5R.copies; i++) {
    const x = startX + i * (CARD.w + PRINT_5R.gap)
    const y = startY
    ctx.drawImage(cardImg, x, y, CARD.w, CARD.h)

    // Subtle hairline corner crop marks outside each card (never touching card art)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)'
    ctx.lineWidth = 2
    const offset = 14
    const len = 28
    const corners: [number, number, number, number][] = [
      [x, y, -1, -1],
      [x + CARD.w, y, 1, -1],
      [x, y + CARD.h, -1, 1],
      [x + CARD.w, y + CARD.h, 1, 1],
    ]
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath()
      ctx.moveTo(cx + dx * offset, cy)
      ctx.lineTo(cx + dx * (offset + len), cy)
      ctx.moveTo(cx, cy + dy * offset)
      ctx.lineTo(cx, cy + dy * (offset + len))
      ctx.stroke()
    }
  }

  // Subtle dashed center cut guide between the two copies
  const centerX = Math.round(PRINT_5R.w / 2)
  ctx.save()
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)'
  ctx.lineWidth = 2
  ctx.setLineDash([12, 12])
  ctx.beginPath()
  ctx.moveTo(centerX, 90)
  ctx.lineTo(centerX, PRINT_5R.h - 90)
  ctx.stroke()
  ctx.restore()

  return canvas.toDataURL('image/png')
}

// Browser demo printing: one image filling the exact 5R page size, no margins.
// In the kiosk build, Electron prints this same 5R PNG silently to a named printer instead.
export function printImage(dataUrl: string, pageCss: string) {
  let style = document.getElementById('print-page-style') as HTMLStyleElement | null
  if (!style) {
    style = document.createElement('style')
    style.id = 'print-page-style'
    document.head.appendChild(style)
  }
  style.textContent = `@page { size: ${pageCss}; margin: 0; }`
  const root = document.getElementById('print-root')!
  root.innerHTML = ''
  const img = new Image()
  img.src = dataUrl
  root.appendChild(img)
  img.onload = () => window.print()
}

export function downloadImage(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}

// Uploads the single-card PNG to the local photobooth server so the guest can scan a QR code on their phone.
export async function shareCardForQr(id: string, filename: string, dataUrl: string): Promise<string> {
  const res = await fetch('/api/share', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, filename, dataUrl }),
  })
  if (!res.ok) throw new Error('Share endpoint unavailable')
  const { downloadPath } = (await res.json()) as { downloadPath: string }

  // Prefer the machine's real LAN IP so phones on the same Wi-Fi can scan & open the link.
  let origin = window.location.origin
  try {
    const infoRes = await fetch('/api/host-info')
    if (infoRes.ok) {
      const info = (await infoRes.json()) as { origin?: string }
      if (info.origin) origin = info.origin
    }
  } catch {
    // Fall back to current origin
  }
  return `${origin}${downloadPath}`
}
