import { useId } from 'react'
import type { PokeType } from '../types'

// Glossy collector TCG energy orbs matching our Figma Pokémon card templates.
export const typeColor: Record<PokeType, string> = {
  normal: '#c4cbd4',
  fire: '#e6461a',
  water: '#2880e6',
  grass: '#3bb043',
  electric: '#f2c116',
  ice: '#5bc9c2',
  fighting: '#ce416b',
  poison: '#ab6ac8',
  ground: '#bd6a2c',
  flying: '#7a9be0',
  psychic: '#f25c84',
  bug: '#86b828',
  rock: '#b8a572',
  ghost: '#5a5ca8',
  dragon: '#166cc4',
  dark: '#4d4759',
  steel: '#5a8ea2',
  fairy: '#ea7ce0',
}

const orbStops: Record<PokeType, [string, string, string]> = {
  normal: ['#f5f7fa', '#c4cbd4', '#8a94a3'],
  fire: ['#ff9e44', '#e6461a', '#9e1f05'],
  water: ['#6ac8ff', '#2880e6', '#10459e'],
  grass: ['#82e06e', '#3bb043', '#196e24'],
  electric: ['#fff066', '#f2c116', '#b88100'],
  ice: ['#b5f5f2', '#5bc9c2', '#268580'],
  fighting: ['#f580a2', '#ce416b', '#871c3d'],
  poison: ['#d9a8f0', '#ab6ac8', '#6b3487'],
  ground: ['#e8a164', '#bd6a2c', '#7a3d10'],
  flying: ['#bcd3ff', '#7a9be0', '#3f5da3'],
  psychic: ['#ffa3bc', '#f25c84', '#a8224a'],
  bug: ['#c7eb6c', '#86b828', '#4f730b'],
  rock: ['#e3d4aa', '#b8a572', '#78663a'],
  ghost: ['#9d9ee0', '#5a5ca8', '#2e2f6b'],
  dragon: ['#6eb4ff', '#166cc4', '#083a78'],
  dark: ['#8c8499', '#4d4759', '#25212e'],
  steel: ['#9ec9d9', '#5a8ea2', '#2e5766'],
  fairy: ['#ffc4fa', '#ea7ce0', '#a3399a'],
}

export const typeNames = Object.keys(typeColor) as PokeType[]

const glyph: Record<PokeType, string> = {
  normal: 'M50 15 L58 37 L81 37 L62 51 L69 74 L50 60 L31 74 L38 51 L19 37 L42 37 Z',
  fire: 'M50 18c4 14 22 22 22 42a22 22 0 0 1-44 0c0-10 6-16 10-20 0 8 4 12 8 12-2-12 0-24 4-34z',
  water: 'M50 16c10 16 22 30 22 44a22 22 0 0 1-44 0c0-14 12-28 22-44z',
  grass: 'M24 76C24 44 44 24 78 22c0 34-20 54-50 54l26-28-4-4-26 28z',
  electric: 'M58 14 26 56h20l-6 30 34-44H54z',
  ice: 'M47 16h6v26l18-12 3 5-19 13 19 13-3 5-18-12v26h-6V54L29 66l-3-5 19-13-19-13 3-5 18 12z',
  fighting: 'M28 40h44v30a8 8 0 0 1-8 8H36a8 8 0 0 1-8-8zM28 26h10v12H28zM40 22h10v16H40zM52 22h10v16H52zM64 26h8v12h-8z',
  poison: 'M50 20a24 22 0 1 1-0.01 0zM38 64h24v14H38z',
  ground: 'M20 74 38 30h40L64 74z',
  flying: 'M20 60c20 0 40-14 58-36-2 22-14 42-34 50 10 0 18-2 26-8-10 14-30 16-50-6z',
  psychic: 'M50 22a28 28 0 1 1-28 28h10a18 18 0 1 0 18-18 9 9 0 1 0 9 9h8a17 17 0 1 1-17-19z',
  bug: 'M50 30c14 0 22 12 22 26s-8 22-22 22-22-8-22-22 8-26 22-26zM40 18l6 10M60 18l-6 10',
  rock: 'M30 30 56 22l20 22-8 30H34L22 52z',
  ghost: 'M26 78V48a24 24 0 0 1 48 0v30l-8-6-8 6-8-6-8 6-8-6z',
  dragon: 'M50 16 76 50 50 84 24 50zM50 34 40 50l10 16 10-16z',
  dark: 'M60 18a32 32 0 1 0 22 46A26 26 0 0 1 60 18z',
  steel: 'M50 18 78 34v32L50 82 22 66V34zM50 36a14 14 0 1 0 0.01 0z',
  fairy: 'M50 14l9 26 27 1-21 17 8 26-23-15-23 15 8-26-21-17 27-1z',
}

export function TypeIcon({ type, size }: { type: PokeType; size: number }) {
  const uid = useId().replace(/:/g, '')
  const [c1, c2, c3] = orbStops[type]
  const darkGlyph = type === 'electric' || type === 'normal'
  const fill = darkGlyph ? '#1a1a1a' : '#ffffff'

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <radialGradient id={`orb-${uid}`} cx="36" cy="30" r="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} />
          <stop offset="58%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#orb-${uid})`} stroke="#1a1a1a" strokeWidth="5" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.5" />
      <ellipse cx="42" cy="27" rx="22" ry="11" fill="#ffffff" opacity="0.38" />
      <path
        d={glyph[type]}
        fill={fill}
        fillRule="evenodd"
        stroke={type === 'bug' ? fill : 'none'}
        strokeWidth="5"
        strokeLinecap="round"
        transform="translate(50 50) scale(0.76) translate(-50 -50)"
      />
    </svg>
  )
}
