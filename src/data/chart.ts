import type { BranchId } from '@/data/games'

/** Switch-era Pokémon games that are not in the archive. Shown greyed out on the chart. */
export interface GhostGame {
  id: string
  title: string
  year: number
  kind: string
}

export const ghostGames: GhostGame[] = [
  { id: 'pokken', title: 'Pokkén Tournament DX', year: 2017, kind: 'Fighting' },
  { id: 'quest', title: 'Pokémon Quest', year: 2018, kind: 'Action RPG' },
  { id: 'mdx', title: 'Mystery Dungeon: Rescue Team DX', year: 2020, kind: 'Dungeon crawler' },
  { id: 'cafe', title: 'Pokémon Café ReMix', year: 2020, kind: 'Puzzle' },
  { id: 'unite', title: 'Pokémon Unite', year: 2021, kind: 'Team battle' },
  { id: 'dpr', title: 'Detective Pikachu Returns', year: 2023, kind: 'Adventure' },
  { id: 'champions', title: 'Pokémon Champions', year: 2026, kind: 'Battle' },
]

export const ghostById = Object.fromEntries(ghostGames.map((game) => [game.id, game])) as Record<string, GhostGame>

/** A chart layout: the year of each row, and where each game sits as [row, column]. Column 0 is the main series. */
export interface ChartLayout {
  rows: number[]
  place: Record<string, [number, number]>
}

export const wideLayout: ChartLayout = {
  rows: [2017, 2018, 2019, 2020, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
  place: {
    pokken: [0, 4],
    letsgo: [1, 0],
    quest: [1, 4],
    swsh: [2, 0],
    little: [2, 1],
    mdx: [3, 4],
    cafe: [4, 4],
    bdsp: [5, 0],
    snap: [5, 1],
    unite: [5, 4],
    sv: [6, 0],
    arceus: [6, 1],
    dpr: [7, 4],
    nadia: [8, 2],
    za: [9, 1],
    pokopia: [10, 3],
    champions: [10, 4],
  },
}

export const narrowLayout: ChartLayout = {
  rows: [2017, 2018, 2019, 2020, 2020, 2021, 2021, 2022, 2023, 2024, 2025, 2026, 2026],
  place: {
    pokken: [0, 1],
    letsgo: [1, 0],
    quest: [1, 1],
    swsh: [2, 0],
    little: [2, 1],
    mdx: [3, 1],
    cafe: [4, 1],
    bdsp: [5, 0],
    snap: [5, 1],
    unite: [6, 1],
    sv: [7, 0],
    arceus: [7, 1],
    dpr: [8, 1],
    nadia: [9, 1],
    za: [10, 1],
    pokopia: [11, 1],
    champions: [12, 1],
  },
}

export interface ChartEdge {
  from: string
  to: string
  branch: BranchId
}

export const chartEdges: ChartEdge[] = [
  { from: 'letsgo', to: 'swsh', branch: 'main' },
  { from: 'swsh', to: 'bdsp', branch: 'main' },
  { from: 'bdsp', to: 'sv', branch: 'main' },
  { from: 'swsh', to: 'little', branch: 'side' },
  { from: 'bdsp', to: 'snap', branch: 'snap' },
  { from: 'sv', to: 'arceus', branch: 'legends' },
  { from: 'arceus', to: 'za', branch: 'legends' },
  { from: 'sv', to: 'nadia', branch: 'stray' },
  { from: 'sv', to: 'pokopia', branch: 'pokopia' },
]

export const parentsOf = (id: string) => chartEdges.filter((edge) => edge.from !== id && edge.to === id).map((edge) => edge.from)
export const childrenOf = (id: string) => chartEdges.filter((edge) => edge.from === id).map((edge) => edge.to)
