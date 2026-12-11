import { useId } from 'react'

import type { CreatureKind, Game } from '@/data/games'

const W = 400
const H = 300
const GROUND = 204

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

function ridge(rand: () => number, baseY: number, amplitude: number, steps = 16, bottom = H) {
  const points: string[] = []
  for (let i = 0; i <= steps; i += 1) {
    const x = (i / steps) * W
    const wobble =
      i === 0 || i === steps ? amplitude * 0.3 : amplitude * (0.25 + rand() * 0.75)
    points.push(`${x.toFixed(1)} ${(baseY - wobble).toFixed(1)}`)
  }
  return `M -30 ${bottom} L -30 ${baseY} L ${points.join(' L ')} L ${W + 30} ${baseY} L ${W + 30} ${bottom} Z`
}

function crest(rand: () => number, baseY: number, amplitude: number, steps = 16) {
  const points: string[] = []
  for (let i = 0; i <= steps; i += 1) {
    const x = (i / steps) * W
    const wobble = i === 0 || i === steps ? amplitude * 0.3 : amplitude * (0.25 + rand() * 0.75)
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(baseY - wobble).toFixed(1)}`)
  }
  return points.join(' ')
}

function Cloud({
  rand,
  cx,
  baseY,
  width,
  height,
  fill,
  shade,
  opacity = 0.95,
  blurId,
}: {
  rand: () => number
  cx: number
  baseY: number
  width: number
  height: number
  fill: string
  shade: string
  opacity?: number
  blurId: string
}) {
  const phase = rand() * 1.4
  const puffs: Array<{ cx: number; cy: number; rx: number; ry: number; key: string }> = []

  for (let i = 0; i < 6; i += 1) {
    const t = i / 5
    const sway = Math.sin(t * 2.4 + phase) * width * 0.11
    const tidy = (1 - t) * width * 0.1
    puffs.push({
      key: `t${i}`,
      cx: cx + sway - tidy,
      cy: baseY - height * t,
      rx: width * (0.3 - t * 0.13),
      ry: height * (0.11 - t * 0.025),
    })
  }

  for (let i = 0; i < 5; i += 1) {
    const t = i / 4
    puffs.push({
      key: `b${i}`,
      cx: cx - width * 0.34 + t * width * 0.7,
      cy: baseY - height * 0.03 - Math.sin(t * Math.PI) * height * 0.05,
      rx: width * (0.16 + Math.sin(t * Math.PI) * 0.1),
      ry: height * 0.08,
    })
  }

  return (
    <g opacity={opacity} filter={`url(#${blurId})`}>
      <g fill={shade} opacity="0.55" transform={`translate(0 ${height * 0.025})`}>
        {puffs.map((puff) => (
          <ellipse key={puff.key} cx={puff.cx} cy={puff.cy} rx={puff.rx} ry={puff.ry} />
        ))}
      </g>
      <g fill={fill}>
        {puffs.map((puff) => (
          <ellipse key={puff.key} cx={puff.cx - 1} cy={puff.cy - 2} rx={puff.rx} ry={puff.ry} />
        ))}
      </g>
      <g fill="#fffdf6" opacity="0.55">
        {puffs.slice(0, 4).map((puff) => (
          <ellipse key={`h${puff.key}`} cx={puff.cx + puff.rx * 0.18} cy={puff.cy - puff.ry * 0.35} rx={puff.rx * 0.5} ry={puff.ry * 0.45} />
        ))}
      </g>
    </g>
  )
}

function brushwork(rand: () => number, top: number, light: string, dark: string, count = 22) {
  return Array.from({ length: count }, (_, index) => {
    const x = rand() * W
    const y = top + rand() * (H - top)
    const len = 14 + rand() * 46
    const lift = (rand() - 0.5) * 9
    const color = index % 3 === 0 ? dark : light
    return (
      <path
        key={`brush-${index}`}
        d={`M ${x.toFixed(1)} ${y.toFixed(1)} q ${(len * 0.5).toFixed(1)} ${lift.toFixed(1)} ${len.toFixed(1)} ${(lift * 0.3).toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.4 + rand() * 2.2}
        strokeLinecap="round"
        opacity={0.14 + rand() * 0.18}
      />
    )
  })
}

function Pine({ x, y, s, color, opacity = 1 }: { x: number; y: number; s: number; color: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={opacity}>
      <rect x="-1.4" y="-8" width="2.8" height="10" rx="1" />
      <path d="M0 -46 L-10 -20 L10 -20 Z" />
      <path d="M0 -30 L-13 -2 L13 -2 Z" />
    </g>
  )
}

function Palm({ x, y, s, color, opacity = 1, flip = false }: { x: number; y: number; s: number; color: string; opacity?: number; flip?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}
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

function Rock({ x, y, s, color, opacity = 1 }: { x: number; y: number; s: number; color: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={opacity}>
      <path d="M-12 0 L-8 -9 L0 -13 L9 -9 L13 0 Z" />
    </g>
  )
}

function Bush({ x, y, s, color, opacity = 1 }: { x: number; y: number; s: number; color: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={opacity}>
      <ellipse cx="0" cy="-5" rx="14" ry="8" />
      <ellipse cx="-9" cy="-9" rx="8" ry="6" />
      <ellipse cx="8" cy="-10" rx="9" ry="7" />
    </g>
  )
}

function House({ x, y, s, color, accent }: { x: number; y: number; s: number; color: string; accent: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-13" y="-20" width="26" height="20" fill={color} />
      <path d="M-17 -20 L0 -34 L17 -20 Z" fill={color} />
      <rect x="-8" y="-13" width="5" height="5" fill={accent} opacity="0.9" />
      <rect x="4" y="-13" width="5" height="5" fill={accent} opacity="0.6" />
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
          <rect key={win.key} x={win.cx - 1.3} y={win.cy - 1.8} width="2.6" height="3.6" fill={accent} opacity="0.6" />
        ))}
    </g>
  )
}

function Train({ x, y, s, lit = true }: { x: number; y: number; s: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="34" ry="4" fill="#000" opacity="0.16" />
      <rect x="-30" y="-20" width="60" height="20" rx="4" fill="#2f3a4a" />
      <rect x="-30" y="-24" width="60" height="6" rx="3" fill="#657085" />
      <rect x="-26" y="-17" width="14" height="10" rx="2" fill={lit ? '#ffd98b' : '#aab4c4'} opacity="0.9" />
      <rect x="-8" y="-17" width="14" height="10" rx="2" fill={lit ? '#ffd98b' : '#aab4c4'} opacity="0.75" />
      <rect x="10" y="-17" width="14" height="10" rx="2" fill={lit ? '#ffd98b' : '#aab4c4'} opacity="0.9" />
      <rect x="-31" y="-5" width="62" height="3" rx="1.5" fill="#c9d0da" opacity="0.45" />
      <circle cx="-19" cy="3" r="4" fill="#1a212c" />
      <circle cx="-4" cy="3" r="4" fill="#1a212c" />
      <circle cx="18" cy="3" r="4" fill="#1a212c" />
    </g>
  )
}

function Birds({ x, y, color, opacity = 0.6 }: { x: number; y: number; color: string; opacity?: number }) {
  return (
    <g fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity={opacity}>
      <path d={`M ${x} ${y} q 4 -4 8 0 q 4 -4 8 0`} />
      <path d={`M ${x + 26} ${y - 9} q 3 -3 6 0 q 3 -3 6 0`} />
      <path d={`M ${x - 20} ${y - 14} q 2.5 -2.5 5 0 q 2.5 -2.5 5 0`} />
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

export function GameArt({ game, className }: { game: Game; className?: string }) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const palette = game.pal
  const rand = seeded(hash(game.id))

  const skyId = `sky-${uid}`
  const groundId = `ground-${uid}`
  const sunId = `sun-${uid}`
  const cloudId = `cloud-${uid}`
  const blurId = `blur-${uid}`
  const vigId = `vig-${uid}`
  const glowId = `glow-${uid}`

  const sunX = 70 + rand() * 240
  const sunY = 52 + rand() * 42
  const night = Boolean(game.night)
  const cloudLight = night ? '#dfe5f4' : '#fffaf0'
  const cloudShade = night ? '#7c86a8' : '#b9c9d8'

  const showCloud = game.scene !== 'desert' && game.scene !== 'city'
  const showTrain = game.scene === 'field'
  const showBirds = game.scene !== 'desert' && game.scene !== 'city'

  const color = palette.silhouette
  const back: React.ReactNode[] = []
  const front: React.ReactNode[] = []

  const leftX = 24 + rand() * 60
  const rightX = 300 + rand() * 62

  switch (game.scene) {
    case 'field':
      back.push(<Pine key="p1" x={leftX} y={GROUND + 6} s={0.85} color={color} opacity={0.5} />)
      back.push(<Pine key="p2" x={leftX - 30} y={GROUND + 12} s={0.55} color={color} opacity={0.35} />)
      back.push(<Pine key="p3" x={rightX} y={GROUND + 4} s={0.9} color={color} opacity={0.45} />)
      front.push(<Bush key="b1" x={leftX + 48} y={GROUND + 42} s={0.55} color={color} opacity={0.55} />)
      front.push(<Bush key="b2" x={rightX - 38} y={GROUND + 52} s={0.45} color={color} opacity={0.5} />)
      break
    case 'mountain':
      back.push(<Pine key="p1" x={leftX} y={GROUND + 8} s={0.7} color={color} opacity={0.4} />)
      back.push(<Pine key="p2" x={rightX} y={GROUND + 10} s={0.55} color={color} opacity={0.35} />)
      front.push(<Rock key="r1" x={leftX + 40} y={GROUND + 44} s={0.9} color={color} opacity={0.55} />)
      front.push(<Rock key="r2" x={rightX - 40} y={GROUND + 56} s={1.2} color={color} opacity={0.6} />)
      break
    case 'jungle':
      back.push(<Palm key="p1" x={leftX - 6} y={GROUND + 8} s={1.05} color={color} opacity={0.55} />)
      back.push(<Palm key="p2" x={leftX - 46} y={GROUND + 14} s={0.8} color={color} opacity={0.35} flip />)
      back.push(<Palm key="p3" x={rightX + 4} y={GROUND + 6} s={1.15} color={color} opacity={0.5} />)
      front.push(<Bush key="b1" x={leftX + 44} y={GROUND + 44} s={0.7} color={color} opacity={0.6} />)
      front.push(<Bush key="b2" x={rightX - 46} y={GROUND + 54} s={0.85} color={color} opacity={0.65} />)
      break
    case 'city':
      back.push(<Building key="b1" x={38} w={34} h={66} color={color} accent={palette.accent} lit />)
      back.push(<Building key="b2" x={78} w={28} h={96} color={color} accent={palette.accent} lit />)
      back.push(<Building key="b3" x={112} w={24} h={54} color={color} accent={palette.accent} lit />)
      back.push(<Building key="b4" x={318} w={30} h={84} color={color} accent={palette.accent} lit />)
      back.push(<Building key="b5" x={356} w={36} h={62} color={color} accent={palette.accent} lit />)
      back.push(<Building key="b6" x={384} w={26} h={100} color={color} accent={palette.accent} lit />)
      front.push(<Rock key="r1" x={128} y={GROUND + 48} s={0.7} color={color} opacity={0.5} />)
      break
    case 'town':
      back.push(<House key="h1" x={leftX} y={GROUND + 8} s={1.1} color={color} accent={palette.accent} />)
      back.push(<House key="h2" x={rightX} y={GROUND + 14} s={0.9} color={color} accent={palette.accent} />)
      back.push(<Pine key="p1" x={leftX + 46} y={GROUND + 12} s={0.5} color={color} opacity={0.4} />)
      front.push(<Bush key="b1" x={102} y={GROUND + 50} s={0.6} color={color} opacity={0.5} />)
      break
    case 'desert':
      back.push(<Rock key="r1" x={leftX} y={GROUND + 22} s={1.5} color={color} opacity={0.45} />)
      back.push(<Rock key="r2" x={rightX} y={GROUND + 18} s={2.1} color={color} opacity={0.4} />)
      back.push(<Rock key="r3" x={rightX - 56} y={GROUND + 26} s={1.1} color={color} opacity={0.3} />)
      front.push(<Rock key="r4" x={132} y={GROUND + 58} s={0.8} color={color} opacity={0.5} />)
      break
    case 'garden':
      back.push(<Bush key="b1" x={leftX} y={GROUND + 16} s={1.2} color={color} opacity={0.5} />)
      back.push(<Bush key="b2" x={rightX} y={GROUND + 10} s={1} color={color} opacity={0.45} />)
      back.push(<Pine key="p1" x={rightX - 48} y={GROUND + 18} s={0.5} color={color} opacity={0.3} />)
      front.push(<Bush key="b3" x={leftX + 44} y={GROUND + 60} s={0.7} color={color} opacity={0.6} />)
      break
    default:
      break
  }

  const creatureX = 150 + rand() * 44
  const creatureY = GROUND + 82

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
          <stop offset="62%" stopColor={palette.sky[1]} />
          <stop offset="100%" stopColor={palette.sky[1]} />
        </linearGradient>
        <linearGradient id={groundId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.mid} />
          <stop offset="45%" stopColor={palette.ground} />
          <stop offset="100%" stopColor={palette.silhouette} stopOpacity="0.92" />
        </linearGradient>
        <radialGradient id={sunId}>
          <stop offset="0%" stopColor={palette.sun} stopOpacity="0.95" />
          <stop offset="38%" stopColor={palette.accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={cloudId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cloudLight} />
          <stop offset="100%" stopColor={cloudShade} />
        </linearGradient>
        <radialGradient id={vigId} cx="50%" cy="42%" r="78%">
          <stop offset="58%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.32" />
        </radialGradient>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" floodColor={palette.accent} floodOpacity="0.45" />
        </filter>
      </defs>

      <rect width={W} height={H} fill={`url(#${skyId})`} />

      {night &&
        Array.from({ length: 22 }, (_, index) => (
          <circle
            key={`star-${index}`}
            cx={rand() * W}
            cy={rand() * 120}
            r={0.4 + rand() * 1.1}
            fill="#fff"
            opacity={0.2 + rand() * 0.5}
          />
        ))}

      <circle cx={sunX} cy={sunY} r="66" fill={`url(#${sunId})`} />
      <circle cx={sunX} cy={sunY} r="15" fill={palette.sun} opacity="0.9" />

      {showCloud && (
        <Cloud
          rand={rand}
          cx={70 + rand() * 260}
          baseY={168}
          width={150 + rand() * 40}
          height={92 + rand() * 34}
          fill={`url(#${cloudId})`}
          shade={cloudShade}
          opacity={night ? 0.8 : 0.95}
          blurId={blurId}
        />
      )}

      <path d={crest(rand, 174, 38)} fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="1.2" />
      <path d={ridge(rand, 176, 40)} fill={palette.far} opacity="0.72" />

      <path d={ridge(rand, GROUND - 6, 20, 14)} fill={palette.mid} opacity="0.9" />
      <path d={ridge(rand, GROUND, 10, 12)} fill={palette.ground} />

      <rect y={GROUND} width={W} height={H - GROUND} fill={`url(#${groundId})`} />
      <path
        d={`M -10 ${H} C 80 ${GROUND + 24} 120 ${GROUND + 40} 220 ${GROUND + 48} C 300 ${GROUND + 54} 350 ${GROUND + 60} ${W + 10} ${GROUND + 30} L ${W + 10} ${H} Z`}
        fill={palette.ground}
        opacity="0.75"
      />
      <path
        d={`M -10 ${GROUND + 22} C 70 ${GROUND + 34} 140 ${GROUND + 18} 210 ${GROUND + 30} C 290 ${GROUND + 44} 350 ${GROUND + 40} ${W + 10} ${GROUND + 28}`}
        fill="none"
        stroke="#fff"
        strokeOpacity="0.14"
        strokeWidth="1.6"
      />

      {showTrain && <Train x={300 + rand() * 30} y={GROUND + 2} s={0.78} lit={!night} />}
      {showBirds && <Birds x={60 + rand() * 120} y={78 + rand() * 40} color={palette.silhouette} opacity={0.35} />}

      {back}

      {game.creature !== 'none' && (
        <g
          transform={`translate(${creatureX} ${creatureY}) scale(${game.creature === 'blob' ? 0.92 : 0.9})`}
          fill={palette.silhouette}
          filter={`url(#${glowId})`}
        >
          <Creature kind={game.creature} color={palette.silhouette} />
        </g>
      )}

      {front}

      <g>{brushwork(rand, GROUND + 18, '#fff8e8', '#122018', 26)}</g>

      <g opacity="0.8">
        {Array.from({ length: 9 }, (_, index) => {
          const x = 18 + rand() * (W - 40)
          const y = GROUND + 36 + rand() * (H - GROUND - 50)
          return (
            <g key={`flower-${index}`}>
              <circle cx={x} cy={y} r={1.4} fill={index % 2 ? '#ffe6a8' : '#ffb9c8'} opacity="0.8" />
              <path d={`M ${x} ${y} l 0 5`} stroke={palette.ground} strokeWidth="0.8" opacity="0.6" />
            </g>
          )
        })}
      </g>

      <rect width={W} height={H} fill={`url(#${vigId})`} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Hero landscape: a wide painted valley with a train on the ridge.    */
/* ------------------------------------------------------------------ */

export function HeroLandscape() {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const rand = seeded(9271)
  const skyId = `hsky-${uid}`
  const fieldId = `hfield-${uid}`
  const sunId = `hsun-${uid}`
  const cloudId = `hcloud-${uid}`
  const blurId = `hblur-${uid}`
  const vigId = `hvig-${uid}`

  return (
    <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="size-full">
      <defs>
        <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050d1d" />
          <stop offset="26%" stopColor="#0a2044" />
          <stop offset="50%" stopColor="#155489" />
          <stop offset="68%" stopColor="#3a86b0" />
          <stop offset="80%" stopColor="#a9ccd2" />
          <stop offset="100%" stopColor="#e6ecd9" />
        </linearGradient>
        <linearGradient id={fieldId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86ad4d" />
          <stop offset="42%" stopColor="#5c8c3f" />
          <stop offset="100%" stopColor="#2c542c" />
        </linearGradient>
        <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#ffdf9a" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffdf9a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={cloudId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="55%" stopColor="#dfe9ef" />
          <stop offset="100%" stopColor="#93aec7" />
        </linearGradient>
        <radialGradient id={vigId} cx="50%" cy="38%" r="80%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#02060f" stopOpacity="0.5" />
        </radialGradient>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      <rect width="1440" height="820" fill={`url(#${skyId})`} />

      <circle cx="1010" cy="250" r="290" fill={`url(#${sunId})`} />

      <Cloud
        rand={rand}
        cx={965}
        baseY={548}
        width={420}
        height={420}
        fill={`url(#${cloudId})`}
        shade="#8fa9c2"
        blurId={blurId}
      />
      <Cloud
        rand={rand}
        cx={250}
        baseY={520}
        width={230}
        height={180}
        fill={`url(#${cloudId})`}
        shade="#a8bccd"
        opacity={0.8}
        blurId={blurId}
      />

      <Birds x={560} y={250} color="#0a1626" opacity={0.45} />

      <path
        d="M -20 560 L 180 486 L 320 540 L 460 470 L 620 548 L 800 500 L 980 556 L 1160 496 L 1320 548 L 1460 512 L 1460 620 L -20 620 Z"
        fill="#34587c"
        opacity="0.9"
      />
      <path
        d="M -20 590 C 200 520 340 580 520 540 C 700 500 860 560 1020 540 C 1180 520 1320 560 1460 536 L 1460 660 L -20 660 Z"
        fill="#3f6b52"
      />

      <path
        d="M -20 640 C 180 596 330 620 500 600 C 690 578 850 626 1040 606 C 1200 590 1330 618 1460 600 L 1460 820 L -20 820 Z"
        fill={`url(#${fieldId})`}
      />

      <path
        d="M 690 610 C 560 640 470 700 360 820 L 640 820 C 720 740 790 690 900 640 Z"
        fill="#e9d8ab"
        opacity="0.22"
      />
      <path
        d="M 720 618 C 610 662 520 716 430 820"
        fill="none"
        stroke="#ffe9b5"
        strokeWidth="3"
        strokeDasharray="10 16"
        opacity="0.45"
      />

      <Train x={1080} y={640} s={2.1} />

      <g fill="none" stroke="#1d3d22" strokeLinecap="round" opacity="0.5">
        <path d="M 120 760 q 10 -34 24 -2 M 150 780 q 8 -28 20 -4 M 200 748 q 9 -30 22 -2" strokeWidth="2" />
        <path d="M 1230 720 q 10 -32 24 -4 M 1270 750 q 8 -26 18 -3 M 1320 726 q 9 -30 22 -2" strokeWidth="2" />
      </g>

      <g>{brushwork(rand, 640, '#f4f6d8', '#163a1f', 46)}</g>

      <g opacity="0.9">
        {Array.from({ length: 26 }, (_, index) => {
          const x = 20 + rand() * 1400
          const y = 690 + rand() * 120
          return (
            <g key={`hf-${index}`}>
              <circle cx={x} cy={y} r={2 + rand() * 1.6} fill={index % 3 === 0 ? '#ffd9c2' : '#ffeeb0'} opacity="0.85" />
              <path d={`M ${x} ${y + 2} l 0 8`} stroke="#2c542c" strokeWidth="1" opacity="0.7" />
            </g>
          )
        })}
      </g>

      <rect width="1440" height="820" fill={`url(#${vigId})`} />
    </svg>
  )
}
