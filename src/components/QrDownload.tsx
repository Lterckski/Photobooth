import { useEffect, useState } from 'react'
import QRCode from 'qrcode'

export function QrDownload({
  url,
  loading,
  error,
  size = 164,
  compact = false,
}: {
  url: string | null
  loading?: boolean
  error?: string | null
  size?: number
  compact?: boolean
}) {
  const [qrSrc, setQrSrc] = useState<string | null>(null)

  useEffect(() => {
    if (!url) {
      setQrSrc(null)
      return
    }
    let alive = true
    QRCode.toDataURL(url, {
      width: size * 2,
      margin: 2,
      color: { dark: '#3b0a0c', light: '#ffffff' },
    })
      .then((src) => {
        if (alive) setQrSrc(src)
      })
      .catch(() => {
        if (alive) setQrSrc(null)
      })
    return () => {
      alive = false
    }
  }, [url, size])

  return (
    <div className={`flex flex-col items-center rounded-xl bg-paper shadow-[0_6px_0_rgba(0,0,0,0.12)] ${compact ? 'gap-2 p-4' : 'gap-3 p-5'}`}>
      <div className="font-mono text-xs font-bold tracking-widest text-puce uppercase">Scan to download photo</div>
      <div
        className="flex items-center justify-center overflow-hidden rounded-lg border-2 border-ink/10 bg-white"
        style={{ width: size, height: size }}
      >
        {qrSrc ? (
          <img src={qrSrc} alt="QR code to download your trading card photo" width={size} height={size} className="block" />
        ) : loading ? (
          <span className="px-3 text-center font-mono text-xs text-ink/50">Generating QR…</span>
        ) : (
          <span className="px-3 text-center font-mono text-xs text-ink/50">{error || 'QR unavailable'}</span>
        )}
      </div>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="max-w-[220px] truncate font-mono text-[11px] text-ink/60 underline hover:text-puce"
        >
          {url.replace(/^https?:\/\//, '')}
        </a>
      ) : (
        <div className="font-mono text-[11px] text-ink/50">Connect to booth Wi-Fi to scan</div>
      )}
    </div>
  )
}
