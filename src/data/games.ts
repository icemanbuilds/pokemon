export type BranchId = 'main' | 'legends' | 'snap' | 'pokopia' | 'side' | 'stray'

export interface Branch {
  id: BranchId
  label: string
  short: string
  blurb: string
  color: string
  /** Soft halo colour for glows and rails. */
  glow: string
  /** Year the branch leaves the mainline spine. */
  /** Deep variant for text and dots on paper. */
  ink: string
  forkYear: number
  forkFrom: string
  /** Column index in the desktop tree (0 is the golden spine). */
  column: number
}

export const branches: Branch[] = [
  {
    id: 'main',
    label: 'Mainline spine',
    short: 'Mainline',
    blurb: 'Creature collecting, gyms and a new region. The golden run the other lines fork from.',
    color: '#f6c76a',
    ink: '#a86f14',
    glow: 'rgba(246, 199, 106, 0.55)',
    forkYear: 2018,
    forkFrom: 'the series itself',
    column: 0,
  },
  {
    id: 'legends',
    label: 'Legends branch',
    short: 'Legends',
    blurb: 'Period pieces and real-time battles. Same world, older or faster.',
    color: '#b49bff',
    ink: '#6d57c9',
    glow: 'rgba(180, 155, 255, 0.5)',
    forkYear: 2022,
    forkFrom: 'Scarlet / Violet',
    column: 1,
  },
  {
    id: 'side',
    label: 'Side experiments',
    short: 'Side',
    blurb: 'Game Freak off the leash: small ideas built as full games.',
    color: '#ff8a5c',
    ink: '#b8502c',
    glow: 'rgba(255, 138, 92, 0.5)',
    forkYear: 2019,
    forkFrom: 'Sword / Shield',
    column: 1,
  },
  {
    id: 'snap',
    label: 'Field research',
    short: 'Snap',
    blurb: 'No battles. A camera, a safari and a region worth photographing.',
    color: '#46d6e6',
    ink: '#167d78',
    glow: 'rgba(70, 214, 230, 0.5)',
    forkYear: 2021,
    forkFrom: 'Brilliant Diamond',
    column: 2,
  },
  {
    id: 'stray',
    label: 'Off catalogue',
    short: 'Stray',
    blurb: 'Filed in the same archive, nowhere near the same universe.',
    color: '#ff6f9c',
    ink: '#b23356',
    glow: 'rgba(255, 111, 156, 0.45)',
    forkYear: 2022,
    forkFrom: 'Scarlet / Violet',
    column: 2,
  },
  {
    id: 'pokopia',
    label: 'Cozy branch',
    short: 'Cozy',
    blurb: 'Building, growing and living with the creatures instead of fighting them.',
    color: '#79e0a3',
    ink: '#3f7f36',
    glow: 'rgba(121, 224, 163, 0.5)',
    forkYear: 2022,
    forkFrom: 'Scarlet / Violet',
    column: 3,
  },
]

export const branchById = Object.fromEntries(branches.map((branch) => [branch.id, branch])) as Record<
  BranchId,
  Branch
>

export type SceneKind = 'field' | 'mountain' | 'jungle' | 'city' | 'town' | 'desert' | 'garden'
export type CreatureKind = 'quad' | 'biped' | 'bird' | 'serpent' | 'deer' | 'blob' | 'none'

export interface Palette {
  sky: [string, string]
  sun: string
  far: string
  mid: string
  ground: string
  silhouette: string
  accent: string
}

export interface Game {
  id: string
  title: string
  year: number
  posted: string
  version: string
  emu: string
  repack: string
  original: string
  repackGB: number
  langs: string
  tags: string[]
  branch: BranchId
  remake?: boolean
  quip: string
  hook: string
  bestFor: string
  story: string
  scene: SceneKind
  creature: CreatureKind
  night?: boolean
  pal: Palette
}

export const games: Game[] = [
  {
    id: 'pokopia',
    quip: 'a garden you can move into',
    hook: 'The town keeps growing after the credits.',
    bestFor: 'Cozy players who open a game to breathe.',
    title: 'Pokémon Pokopia',
    year: 2026,
    posted: 'October 2026',
    version: 'v2.0.1',
    emu: 'Switch 2 emulator',
    repack: '3.3 GB',
    original: '6.9 GB',
    repackGB: 3.3,
    langs: 'ENG / MULTI9',
    tags: ['Digital pets', 'Lifestyle', 'Item crafting', '3D'],
    branch: 'pokopia',
    story:
      'A cosy life sim spin-off: build a town, grow a garden, and share the place with Pokémon. Built for Switch 2 hardware and running here through emulation.',
    scene: 'garden',
    creature: 'blob',
    pal: {
      sky: ['#cdeeff', '#ffe8f2'],
      sun: '#fff6c9',
      far: '#a8cfe0',
      mid: '#a9dfb2',
      ground: '#8ccf9a',
      silhouette: '#1b3326',
      accent: '#8be0a4',
    },
  },
  {
    id: 'za',
    quip: 'Lumiose, but with parkour',
    hook: 'The whole city is the battle map.',
    bestFor: 'Anyone who wanted X and Y to grow up.',
    title: 'Pokémon Legends: Z-A',
    year: 2025,
    posted: 'October 2025',
    version: 'v1.0.0 + DLC',
    emu: '3 emulators',
    repack: '2.4 GB',
    original: '4.4 GB',
    repackGB: 2.4,
    langs: 'ENG / MULTI10',
    tags: ['RPG', 'Item crafting', 'Third-person', '3D', 'Real-time'],
    branch: 'legends',
    story:
      'Lumiose City under redevelopment. Real-time battles in the streets and on the rooftops, a direct return to the setting of X and Y.',
    scene: 'city',
    creature: 'quad',
    night: true,
    pal: {
      sky: ['#0d1430', '#3a1f4d'],
      sun: '#c9a6ff',
      far: '#1a1f42',
      mid: '#14172f',
      ground: '#0e1124',
      silhouette: '#05060d',
      accent: '#ff5ea8',
    },
  },
  {
    id: 'nadia',
    quip: 'not a Pokémon, we checked',
    hook: 'Every archive has one drawer you do not open.',
    bestFor: 'Curiosity, filed under stray.',
    title: 'Treasure of Nadia',
    year: 2024,
    posted: 'August 2024',
    version: 'v1.0117',
    emu: 'native PC',
    repack: 'from 2.3 GB',
    original: '26.7 GB',
    repackGB: 2.3,
    langs: 'RUS / ENG',
    tags: ['Adult', 'Adventure', 'Side view', 'Top-down', '2D'],
    branch: 'stray',
    story:
      'Not a Pokémon game. An adult point-and-click adventure by NLT Media, filed here because it shipped through the same archive and kept showing up in the same lists.',
    scene: 'desert',
    creature: 'none',
    pal: {
      sky: ['#f2a35e', '#ffe0b0'],
      sun: '#fff0c8',
      far: '#c98a55',
      mid: '#b8783f',
      ground: '#a9682f',
      silhouette: '#2a1608',
      accent: '#e0562f',
    },
  },
  {
    id: 'sv',
    quip: 'three stories, one bicycle',
    hook: 'Pick a direction. The credits can wait.',
    bestFor: 'Players who like a region-sized to-do list.',
    title: 'Pokémon Scarlet / Violet',
    year: 2022,
    posted: 'November 2022',
    version: 'v1.0.1 Double Pack',
    emu: 'Ryujinx',
    repack: '4 GB',
    original: '13 GB',
    repackGB: 4,
    langs: 'ENG / MULTI9',
    tags: ['Digital pets', 'RPG', 'Turn-based', 'Third-person', '3D'],
    branch: 'main',
    story:
      'Paldea, a fully open region with three story paths running in parallel and co-op exploration. The current mainline spine, and the fork point for three branches.',
    scene: 'field',
    creature: 'serpent',
    pal: {
      sky: ['#6b3d86', '#ff9a6b'],
      sun: '#ffc27a',
      far: '#4e3366',
      mid: '#453058',
      ground: '#382745',
      silhouette: '#0d0912',
      accent: '#ffb347',
    },
  },
  {
    id: 'arceus',
    quip: 'throw hands, then throw balls',
    hook: 'Centuries early, catching on foot.',
    bestFor: 'Anyone who ever wanted to dodge a Pokémon.',
    title: 'Pokémon Legends: Arceus',
    year: 2022,
    posted: 'January 2022',
    version: 'v1.0.0',
    emu: 'Ryujinx + Win 7 fix',
    repack: '2.2 GB',
    original: '7.8 GB',
    repackGB: 2.2,
    langs: 'ENG / MULTI9',
    tags: ['RPG', 'Third-person', '3D', 'Turn-based'],
    branch: 'legends',
    story:
      'Hisui, centuries before Sinnoh. Survey work, turn-order tricks and throwing balls at startled creatures in the first real open-zone Pokémon game.',
    scene: 'mountain',
    creature: 'deer',
    night: true,
    pal: {
      sky: ['#2a2a52', '#f0a76b'],
      sun: '#ffd58a',
      far: '#3b3a63',
      mid: '#2f2f52',
      ground: '#24243f',
      silhouette: '#0a0a14',
      accent: '#ffd58a',
    },
  },
  {
    id: 'bdsp',
    quip: 'the same Sinnoh, smaller shoes',
    hook: 'Nostalgia, rebuilt to scale.',
    bestFor: 'Sinnoh loyalists and underground diggers.',
    title: 'Brilliant Diamond / Shining Pearl',
    year: 2021,
    posted: 'November 2021',
    version: 'v1.1.1',
    emu: 'Ryujinx / Yuzu',
    repack: '2.7 GB',
    original: '13.9 GB',
    repackGB: 2.7,
    langs: 'ENG / MULTI9',
    tags: ['RPG', '3D', 'Turn-based'],
    branch: 'main',
    remake: true,
    story:
      'Sinnoh in chibi form, rebuilt beat for beat with modern quality-of-life touches and the Grand Underground underneath it all.',
    scene: 'mountain',
    creature: 'biped',
    pal: {
      sky: ['#b4d6f2', '#fae9f4'],
      sun: '#ffffff',
      far: '#8fb3cf',
      mid: '#bcd0e2',
      ground: '#dae6f2',
      silhouette: '#26323f',
      accent: '#ff9ed2',
    },
  },
  {
    id: 'snap',
    quip: 'no battles, all vibes',
    hook: 'The best shot is the one you wait for.',
    bestFor: 'Photographers and patient observers.',
    title: 'New Pokémon Snap',
    year: 2021,
    posted: 'May 2021',
    version: 'v1.1.0',
    emu: 'Ryujinx',
    repack: '5.4 GB',
    original: '6.4 GB',
    repackGB: 5.4,
    langs: 'ENG / MULTI9',
    tags: ['Arcade', 'Gun game', 'First-person', '3D'],
    branch: 'snap',
    story:
      'A photo safari through the Lental region. Score shots, chase the Illumina phenomenon, and never throw a single ball.',
    scene: 'jungle',
    creature: 'bird',
    pal: {
      sky: ['#1e7a5f', '#a7e7bd'],
      sun: '#ffef9e',
      far: '#1d5f4b',
      mid: '#256e52',
      ground: '#1b4f3e',
      silhouette: '#08140f',
      accent: '#ffe27a',
    },
  },
  {
    id: 'little',
    quip: 'one town, one very long night',
    hook: 'The entire war happens inside one head.',
    bestFor: 'Players who like small games with big arguments.',
    title: 'Little Town Hero',
    year: 2019,
    posted: 'July 2020',
    version: 'v1.0.0',
    emu: 'native PC',
    repack: '692 MB',
    original: '3 GB',
    repackGB: 0.692,
    langs: 'ENG / MULTI4',
    tags: ['RPG', '3D', 'Turn-based'],
    branch: 'side',
    story:
      'Game Freak off the leash: one town, one night, and battles fought with ideas instead of party members.',
    scene: 'town',
    creature: 'biped',
    pal: {
      sky: ['#4b3f6e', '#ffb37a'],
      sun: '#ffd9a0',
      far: '#3b3358',
      mid: '#4a3f5e',
      ground: '#332c44',
      silhouette: '#12101c',
      accent: '#ffd28a',
    },
  },
  {
    id: 'swsh',
    quip: 'stadium rock, giant sheep',
    hook: 'Ten thousand fans, one enormous sheep.',
    bestFor: 'Gym-challenge romantics.',
    title: 'Pokémon Sword / Shield',
    year: 2019,
    posted: 'February 2021',
    version: 'v1.3.1 + 2 DLCs',
    emu: 'Yuzu',
    repack: '3.3 GB',
    original: '24.8 GB',
    repackGB: 3.3,
    langs: 'ENG / MULTI9',
    tags: ['Digital pets', 'RPG', '3D', 'Turn-based'],
    branch: 'main',
    story:
      "Galar's gym challenge across a green, industrial Britain, with Dynamax turning stadiums into kaiju arenas. The last mainline entry before the open-world pivot.",
    scene: 'field',
    creature: 'quad',
    pal: {
      sky: ['#7ea9cc', '#d6ecf7'],
      sun: '#eaf6ff',
      far: '#6f8fa8',
      mid: '#4c7f5c',
      ground: '#3f6b4e',
      silhouette: '#0f1c22',
      accent: '#4fb8ff',
    },
  },
  {
    id: 'letsgo',
    quip: 'Kanto, but it hugs back',
    hook: 'Your partner rides on your shoulder. Obviously.',
    bestFor: 'First-timers and nostalgia trips.',
    title: "Let's Go, Pikachu / Eevee",
    year: 2018,
    posted: 'February 2021',
    version: 'v1.0.2',
    emu: 'Yuzu',
    repack: '1.2 GB',
    original: '8.4 GB',
    repackGB: 1.2,
    langs: 'ENG / MULTI9',
    tags: ['Digital pets', 'RPG', '3D', 'Turn-based'],
    branch: 'main',
    remake: true,
    story:
      'Kanto rebuilt for a new generation: overworld encounters, motion-controlled catches carried over from Pokémon GO, and a partner who never leaves your shoulder.',
    scene: 'field',
    creature: 'biped',
    pal: {
      sky: ['#8ed4ff', '#e6f6ff'],
      sun: '#fff3c4',
      far: '#7fb3d8',
      mid: '#5c9a72',
      ground: '#4e8a5f',
      silhouette: '#132433',
      accent: '#ffcf3f',
    },
  },
]

export const gameById = Object.fromEntries(games.map((game) => [game.id, game])) as Record<string, Game>

export const pokemonCount = games.filter((game) => game.branch !== 'stray').length
export const yearSpan = [Math.min(...games.map((game) => game.year)), Math.max(...games.map((game) => game.year))] as const
