import type { CSSProperties } from 'react'
import { TypeIcon } from '../components/TypeIcon'
import { cardArt, type CardArtSize, type CardTemplate, type TextSlot } from '../themes'
import { CARD, type Details } from '../types'
import { fitFont } from './helpers'

function slotFontStyle(slot: TextSlot, text: string, maxCharsBeforeShrink = 14): CSSProperties {
  const isItalic = slot.style.toLowerCase().includes('italic')
  const weight = slot.style.includes('ExtraBold')
    ? 800
    : slot.style.includes('Bold') && !slot.style.includes('Semi')
      ? 700
      : slot.style.includes('SemiBold')
        ? 600
        : 700

  const family =
    slot.font === 'Montserrat'
      ? "'Montserrat', 'Cabin', sans-serif"
      : slot.font === 'Barlow Condensed'
        ? "'Barlow Condensed', sans-serif"
        : "'Fredoka', 'Space Grotesk', sans-serif"

  const fontSize = fitFont(text, slot.size, Math.max(16, Math.round(slot.size * 0.62)), maxCharsBeforeShrink)

  return {
    fontFamily: family,
    fontWeight: weight,
    fontStyle: isItalic ? 'italic' : 'normal',
    fontSize,
    color: slot.color,
    textAlign: slot.align === 'LEFT' ? 'left' : slot.align === 'RIGHT' ? 'right' : 'center',
    lineHeight: 1.14,
  }
}

// Trading card, 2.5 x 3.5 in at 300 DPI (750 x 1050 px), 0.125 in corners.
// Renders our exported 300 DPI Figma template artwork with live guest photo + live text/orb overlays.
export function TradingCard({ theme, photo, details, art = 'screen' }: { theme: CardTemplate; photo: string; details: Details; art?: CardArtSize }) {
  const isPoke = theme.layout === 'pokemon' && !!theme.poke
  const displayName = details.name.trim() || (isPoke ? 'YOUR NAME' : 'YOUR NAME HERE')
  const displayDesc = details.description.trim() || theme.descSlot.sample
  const [tl, tr, br, bl] = theme.photo.radii

  const pokeType = details.type || theme.defaultPokeType || 'electric'
  const ability1Name = details.ability1.trim() || theme.poke?.ab1.sample || 'Power Pose'
  const ability2Name = details.ability2.trim() || theme.poke?.ab2.sample || 'Quick Flash'

  return (
    <div
      style={{
        position: 'relative',
        width: CARD.w,
        height: CARD.h,
        borderRadius: CARD.radius,
        overflow: 'hidden',
        // Shown only while the art loads: the card's own accent colour, not black.
        backgroundColor: theme.accent,
      }}
    >
      {/* Full-bleed 300 DPI Figma card template */}
      <img
        src={cardArt(theme, art)}
        alt={theme.name}
        loading={art === 'thumb' ? 'lazy' : 'eager'}
        decoding="async"
        style={{
          position: 'absolute',
          inset: 0,
          width: CARD.w,
          height: CARD.h,
          display: 'block',
          objectFit: 'cover',
        }}
      />

      {/* Guest photo clipped precisely into the Figma Photo slot */}
      <div
        style={{
          position: 'absolute',
          left: theme.photo.x,
          top: theme.photo.y,
          width: theme.photo.w,
          height: theme.photo.h,
          borderRadius: `${tl}px ${tr}px ${br}px ${bl}px`,
          overflow: 'hidden',
        }}
      >
        <img
          src={photo}
          alt="Guest"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>

      {/* Live Name overlay */}
      <div
        style={{
          position: 'absolute',
          left: theme.nameSlot.x,
          top: theme.nameSlot.y,
          width: theme.nameSlot.w,
          height: theme.nameSlot.h,
          display: 'flex',
          alignItems: 'center',
          justifyContent: theme.nameSlot.align === 'LEFT' ? 'flex-start' : 'center',
          padding: theme.nameSlot.align === 'LEFT' ? '0 4px' : '0 18px',
          boxSizing: 'border-box',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          textTransform: isPoke ? 'none' : 'uppercase',
          ...slotFontStyle(theme.nameSlot, displayName, isPoke ? 11 : 14),
        }}
      >
        {displayName}
      </div>

      {/* Live Description overlay */}
      <div
        style={{
          position: 'absolute',
          left: theme.descSlot.x,
          top: theme.descSlot.y,
          width: theme.descSlot.w,
          height: theme.descSlot.h,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8px 18px',
          boxSizing: 'border-box',
          overflow: 'hidden',
          ...slotFontStyle(theme.descSlot, displayDesc, 26),
        }}
      >
        {displayDesc}
      </div>

      {/* Pokémon dynamic Energy Orbs + Abilities */}
      {isPoke && theme.poke && (
        <>
          <div
            style={{
              position: 'absolute',
              left: theme.poke.typeOrb.x,
              top: theme.poke.typeOrb.y,
            }}
          >
            <TypeIcon type={pokeType} size={theme.poke.typeOrb.w} />
          </div>

          <div
            style={{
              position: 'absolute',
              left: theme.poke.ab1Orb.x,
              top: theme.poke.ab1Orb.y,
            }}
          >
            <TypeIcon type={details.ability1Type} size={theme.poke.ab1Orb.w} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: theme.poke.ab1.x,
              top: theme.poke.ab1.y - 4,
              width: 470,
              height: theme.poke.ab1.h + 8,
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              ...slotFontStyle(theme.poke.ab1, ability1Name, 14),
            }}
          >
            {ability1Name}
          </div>

          <div
            style={{
              position: 'absolute',
              left: theme.poke.ab2Orb.x,
              top: theme.poke.ab2Orb.y,
            }}
          >
            <TypeIcon type={details.ability2Type} size={theme.poke.ab2Orb.w} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: theme.poke.ab2.x,
              top: theme.poke.ab2.y - 4,
              width: 470,
              height: theme.poke.ab2.h + 8,
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              ...slotFontStyle(theme.poke.ab2, ability2Name, 14),
            }}
          >
            {ability2Name}
          </div>
        </>
      )}
    </div>
  )
}
