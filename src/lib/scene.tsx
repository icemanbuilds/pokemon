import { useId } from 'react'

import type { CreatureKind, Game, SceneKind } from '@/data/games'

const W = 400
const H = 250
const GROUND = 184

function hash(input: string) {
  let value = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    value ^= input.charCodeAt(i)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

function seeded(seed: number) {
  let state = seed || 1
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function ridge(rand: () => number, baseY: number, amplitude: number, steps = 15) {
  const points: string[] = []
  for (let i = 0; i <= steps; i += 1) {
    const x = (i / steps) * W
    const wobble = i === 0 || i === steps ? amplitude * 0.25 : rand() * amplitude
    points.push(`${x.toFixed(1)} ${(baseY - wobble).toFixed(1)}`)
  }
  return `M -20 ${H} L -20 ${baseY} L ${points.join(' L ')} L ${W + 20} ${baseY} L ${W + 20} ${H} Z`
}

function Pine({ x, s, color, opacity = 1 }: { x: number; s: number; color: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`} fill={color} opacity={opacity}>
      <rect x="-1.6" y="-9" width="3.2" height="11" rx="1" />
      <path d="M0 -48 L-11 -20 L11 -20 Z" />
      <path d="M0 -32 L-14 3 L14 3 Z" />
    </g>
  )
}

function Palm({ x, s, color, opacity = 1, flip = false }: { x: number; s: number; color: string; opacity?: number; flip?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${GROUND}) scale(${flip ? -s : s} ${s})`}
      fill="none"
      stroke={color}
      strokeLinecap="round"
      opacity={opacity}
    >
      <path d="M0 0 C -3 -16 -2 -30 3 -44" strokeWidth="4" />
      <path d="M3 -44 C -8 -52 -18 -50 -24 -44" strokeWidth="6" />
      <path d="M3 -44 C 12 -54 22 -52 27 -45" strokeWidth="6" />
      <path d="M3 -44 C 2 -56 -4 -62 -12 -63" strokeWidth="5" />
      <path d="M3 -44 C 8 -54 16 -58 23 -58" strokeWidth="5" />
    </g>
  )
}

function Rock({ x, y, s, color, opacity = 1 }: { x: number; y?: number; s: number; color: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y ?? GROUND}) scale(${s})`} fill={color} opacity={opacity}>
      <path d="M-12 0 L-8 -9 L0 -13 L9 -9 L13 0 Z" />
    </g>
  )
}

function Bush({ x, s, color, opacity = 1 }: { x: number; s: number; color: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`} fill={color} opacity={opacity}>
      <ellipse cx="0" cy="-5" rx="14" ry="8" />
      <ellipse cx="-9" cy="-9" rx="8" ry="6" />
      <ellipse cx="8" cy="-10" rx="9" ry="7" />
    </g>
  )
}

function House({ x, s, color, accent }: { x: number; s: number; color: string; accent: string }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
      <path d="M0 -22 L0 0" stroke={color} strokeWidth="1.5" opacity="0.6" />
      <rect x="-13" y="-20" width="26" height="20" fill={color} />
      <path d="M-17 -20 L0 -34 L17 -20 Z" fill={color} />
      <rect x="-8" y="-13" width="5" height="5" fill={accent} opacity="0.8" />
      <rect x="4" y="-13" width="5" height="5" fill={accent} opacity="0.5" />
    </g>
  )
}

function Building({ x, w, h, color, accent, lit }: { x: number; w: number; h: number; color: string; accent: string; lit: boolean }) {
  const columns = Math.max(2, Math.floor(w / 9))
  const rows = Math.max(2, Math.floor(h / 12))
  const windows: Array<{ cx: number; cy: number; key: string }> = []
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < columns; c += 1) {
      const cx = -w / 2 + w / columns / 2 + (c * w) / columns
      const cy = -h + 10 + r * ((h - 14) / rows)
      windows.push({ cx, cy, key: `${r}-${c}` })
    }
  }
  return (
    <g transform={`translate(${x} ${GROUND})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={color} />
      {lit &&
        windows.map((win) => (
          <rect key={win.key} x={win.cx - 1.3} y={win.cy - 1.8} width="2.6" height="3.6" fill={accent} opacity={0.55} />
        ))}
    </g>
  )
}

function Quad({ color }: { color: string }) {
  return (
    <>
      <ellipse cx="0" cy="-30" rx="46" ry="20" />
      <ellipse cx="-38" cy="-42" rx="18" ry="15" />
      <path d="M-52 -50 L-58 -72 L-42 -58 Z" />
      <path d="M-34 -54 L-36 -76 L-24 -60 Z" />
      <path d="M-50 -38 L-68 -33 L-50 -27 Z" />
      <rect x="-34" y="-18" width="11" height="20" rx="5" />
      <rect x="-14" y="-15" width="11" height="17" rx="5" />
      <rect x="16" y="-15" width="11" height="17" rx="5" />
      <rect x="32" y="-18" width="11" height="20" rx="5" />
      <path d="M40 -40 C62 -54 70 -28 56 -18" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
    </>
  )
}

function Creature({ kind, color }: { kind: CreatureKind; color: string }) {
  switch (kind) {
    case 'quad':
      return <Quad color={color} />
    case 'deer':
      return (
        <>
          <Quad color={color} />
          <path
            d="M-46 -54 C-56 -78 -44 -88 -54 -104 M-52 -86 L-68 -94 M-52 -86 L-38 -96"
            fill="none"
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M-32 -58 C-34 -80 -22 -90 -24 -106 M-28 -90 L-14 -102"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )
    case 'biped':
      return (
        <>
          <ellipse cx="0" cy="-34" rx="30" ry="33" />
          <circle cx="0" cy="-76" r="18" />
          <path d="M-12 -88 L-28 -122 L-4 -100 Z" />
          <path d="M12 -88 L28 -122 L4 -100 Z" />
          <ellipse cx="-31" cy="-36" rx="9" ry="13" transform="rotate(-25 -31 -36)" />
          <ellipse cx="31" cy="-36" rx="9" ry="13" transform="rotate(25 31 -36)" />
          <ellipse cx="-13" cy="-4" rx="14" ry="6" />
          <ellipse cx="13" cy="-4" rx="14" ry="6" />
          <path
            d="M26 -54 L46 -72 L38 -46 L56 -56"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </>
      )
    case 'bird':
      return (
        <>
          <ellipse cx="0" cy="-44" rx="31" ry="24" />
          <circle cx="-4" cy="-72" r="15" />
          <path d="M-18 -74 L-40 -70 L-18 -64 Z" />
          <path d="M6 -54 C44 -78 62 -40 30 -16 Z" />
          <path d="M22 -32 C52 -22 64 -32 70 -12 C48 -6 26 -14 18 -26 Z" />
          <path d="M-8 -22 L-12 0 M6 -22 L10 0" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <path d="M-2 -86 L2 -104 L12 -88 Z" />
        </>
      )
    case 'serpent':
      return (
        <>
          <path
            d="M-62 0 C-52 -38 -14 -26 -2 -54 C10 -82 40 -70 44 -98"
            fill="none"
            stroke={color}
            strokeWidth="17"
            strokeLinecap="round"
          />
          <ellipse cx="46" cy="-104" rx="19" ry="13" transform="rotate(-16 46 -104)" />
          <path d="M60 -112 L80 -124 L64 -100 Z" />
          <path d="M10 -70 L20 -90 L28 -68 Z" />
          <path d="M-62 0 C-84 -22 -66 -46 -48 -38" fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" />
        </>
      )
    case 'blob':
      return (
        <>
          <path d="M-46 0 C-58 -34 -30 -60 0 -60 C30 -60 58 -34 46 0 Z" />
          <path
            d="M-30 -2 C-36 10 -26 14 -30 24 M-10 -1 C-14 12 -6 16 -8 26 M12 -2 C8 12 16 14 14 24 M30 -1 C28 10 34 16 32 26"
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
          />
        </>
      )
    default:
      return null
  }
}

function sceneProps(kind: SceneKind, rand: () => number, game: Game, accent: string) {
  const color = game.pal.silhouette
  const back: React.ReactNode[] = []
  const front: React.ReactNode[] = []

  const leftX = 22 + rand() * 70
  const rightX = 300 + rand() * 70

  switch (kind) {
    case 'field':
      back.push(<Pine key="p1" x={leftX} s={0.85 + rand() * 0.3} color={color} opacity={0.5} />)
      back.push(<Pine key="p2" x={leftX - 32} s={0.6} color={color} opacity={0.35} />)
      back.push(<Pine key="p3" x={rightX} s={0.9 + rand() * 0.3} color={color} opacity={0.45} />)
      front.push(<Bush key="b1" x={leftX + 46} s={0.55} color={color} opacity={0.55} />)
      front.push(<Bush key="b2" x={rightX - 44} s={0.45} color={color} opacity={0.5} />)
      break
    case 'mountain':
      back.push(<Pine key="p1" x={leftX} s={0.7} color={color} opacity={0.4} />)
      back.push(<Pine key="p2" x={rightX} s={0.55} color={color} opacity={0.35} />)
      front.push(<Rock key="r1" x={leftX + 40} s={0.9} color={color} opacity={0.55} />)
      front.push(<Rock key="r2" x={rightX - 40} s={1.2} color={color} opacity={0.6} />)
      break
    case 'jungle':
      back.push(<Palm key="p1" x={leftX - 6} s={1.05} color={color} opacity={0.55} />)
      back.push(<Palm key="p2" x={leftX - 46} s={0.8} color={color} opacity={0.35} flip />)
      back.push(<Palm key="p3" x={rightX + 4} s={1.15} color={color} opacity={0.5} />)
      front.push(<Bush key="b1" x={leftX + 44} s={0.7} color={color} opacity={0.6} />)
      front.push(<Bush key="b2" x={rightX - 46} s={0.85} color={color} opacity={0.65} />)
      break
    case 'city':
      back.push(<Building key="b1" x={38} w={34} h={66} color={color} accent={accent} lit />)
      back.push(<Building key="b2" x={78} w={28} h={96} color={color} accent={accent} lit />)
      back.push(<Building key="b3" x={112} w={24} h={54} color={color} accent={accent} lit />)
      back.push(<Building key="b4" x={318} w={30} h={84} color={color} accent={accent} lit />)
      back.push(<Building key="b5" x={356} w={36} h={62} color={color} accent={accent} lit />)
      back.push(<Building key="b6" x={384} w={26} h={100} color={color} accent={accent} lit />)
      front.push(<Rock key="r1" x={128} s={0.7} color={color} opacity={0.5} />)
      break
    case 'town':
      back.push(<House key="h1" x={leftX} s={1.1} color={color} accent={accent} />)
      back.push(<House key="h2" x={rightX} s={0.9} color={color} accent={accent} />)
      back.push(<Pine key="p1" x={leftX + 46} s={0.5} color={color} opacity={0.4} />)
      front.push(<Bush key="b1" x={102} s={0.6} color={color} opacity={0.5} />)
      break
    case 'desert':
      back.push(<Rock key="r1" x={leftX} s={1.5} color={color} opacity={0.45} />)
      back.push(<Rock key="r2" x={rightX} s={2.1} color={color} opacity={0.4} />)
      back.push(<Rock key="r3" x={rightX - 56} s={1.1} color={color} opacity={0.3} />)
      front.push(<Rock key="r4" x={132} s={0.8} color={color} opacity={0.5} />)
      break
    case 'garden':
      back.push(<Bush key="b1" x={leftX} s={1.2} color={color} opacity={0.5} />)
      back.push(<Bush key="b2" x={rightX} s={1} color={color} opacity={0.45} />)
      back.push(<Pine key="p1" x={rightX - 48} s={0.5} color={color} opacity={0.3} />)
      front.push(<Bush key="b3" x={leftX + 44} s={0.7} color={color} opacity={0.6} />)
      break
    default:
      break
  }

  return { back, front }
}

export function GameArt({ game, className }: { game: Game; className?: string }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const palette = game.pal
  const rand = seeded(hash(game.id))

  const sunX = 84 + rand() * 232
  const sunY = 46 + rand() * 34
  const skyId = `sky-${uid}`
  const sunId = `sun-${uid}`
  const groundId = `ground-${uid}`
  const vignetteId = `vig-${uid}`
  const glowId = `glow-${uid}`

  const stars = game.night
    ? Array.from({ length: 34 }, (_, index) => ({
        key: `s${index}`,
        x: rand() * W,
        y: rand() * 150,
        r: 0.4 + rand() * 1.1,
        o: 0.25 + rand() * 0.6,
      }))
    : []

  const { back, front } = sceneProps(game.scene, rand, game, palette.accent)
  const creatureY = GROUND + (game.creature === 'blob' ? 2 : 6)
  const creatureX = 178 + rand() * 44

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`${game.title} artwork`}
    >
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.sky[0]} />
          <stop offset="100%" stopColor={palette.sky[1]} />
        </linearGradient>
        <radialGradient id={sunId}>
          <stop offset="0%" stopColor={palette.sun} stopOpacity="0.95" />
          <stop offset="45%" stopColor={palette.accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={groundId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.ground} />
          <stop offset="100%" stopColor={palette.sky[0]} stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={vignetteId} cx="50%" cy="46%" r="72%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
        </radialGradient>
        <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor={palette.accent} floodOpacity="0.5" />
          <feDropShadow dx="0" dy="0" stdDeviation="16" floodColor={palette.accent} floodOpacity="0.22" />
        </filter>
      </defs>

      <rect width={W} height={H} fill={`url(#${skyId})`} />

      {stars.map((star) => (
        <circle key={star.key} cx={star.x} cy={star.y} r={star.r} fill="#fff" opacity={star.o} />
      ))}

      <circle cx={sunX} cy={sunY} r="54" fill={`url(#${sunId})`} />
      <circle cx={sunX} cy={sunY} r="13" fill={palette.sun} opacity="0.92" />

      <path d={ridge(rand, 150, 52)} fill={palette.far} opacity="0.65" />
      <path d={ridge(rand, 168, 30, 18)} fill={palette.mid} opacity="0.9" />
      <rect y={GROUND} width={W} height={H - GROUND} fill={`url(#${groundId})`} />
      <path d={ridge(rand, GROUND + 12, 8, 20)} fill={palette.ground} opacity="0.55" />

      {back}

      {game.creature !== 'none' && (
        <g
          transform={`translate(${creatureX} ${creatureY}) scale(${game.creature === 'blob' ? 0.9 : 0.98})`}
          fill={palette.silhouette}
          filter={`url(#${glowId})`}
        >
          <Creature kind={game.creature} color={palette.silhouette} />
        </g>
      )}

      {front}

      <rect width={W} height={H} fill={`url(#${vignetteId})`} />
    </svg>
  )
}
