/**
 * Official videos for each game, checked against YouTube's oEmbed record (channel and title).
 * `video` plays in the panel. `stills` is the video whose auto-generated frames serve as screenshots.
 */
export interface GameMedia {
  video: string
  videoTitle: string
  channel: string
  stills: string
}

export const media: Record<string, GameMedia> = {
  letsgo: { video: '9jRtpMKLsts', videoTitle: "Let's Go, Pikachu! and Let's Go, Eevee! trailer", channel: 'The Official Pokémon YouTube channel', stills: '9jRtpMKLsts' },
  swsh: { video: 'fPO2ouGn0lA', videoTitle: 'Sword and Shield overview trailer', channel: 'Nintendo of America', stills: 'fPO2ouGn0lA' },
  little: { video: 'OGk9SqsUGsE', videoTitle: 'Little Town Hero, Nintendo Direct 9.4.2019', channel: 'Nintendo of America', stills: 'OGk9SqsUGsE' },
  bdsp: { video: 'BjCwUk06ZSk', videoTitle: 'Return to the Sinnoh region', channel: 'The Official Pokémon YouTube channel', stills: 'BjCwUk06ZSk' },
  snap: { video: 'Q2f-ivvGw0U', videoTitle: 'New Pokémon Snap overview trailer', channel: 'Nintendo of America', stills: 'Q2f-ivvGw0U' },
  sv: { video: '9ruBLEEqw_c', videoTitle: 'Scarlet and Violet second trailer', channel: 'The Official Pokémon YouTube channel', stills: '9ruBLEEqw_c' },
  arceus: { video: 'QRsbFmM37T4', videoTitle: 'Discover the Hisui region', channel: 'The Official Pokémon YouTube channel', stills: 'vtBHGbBLJTU' },
  za: { video: 'M_KNDtKJJ-8', videoTitle: 'An extended look at Legends: Z-A', channel: 'The Official Pokémon YouTube channel', stills: 'M_KNDtKJJ-8' },
  pokopia: { video: 'SDh6COB0Nqk', videoTitle: 'Pokopia extended trailer', channel: 'The Official Pokémon YouTube channel', stills: 'SDh6COB0Nqk' },
}

/** A frame from the video at roughly a quarter, half and three quarters through (n = 1, 2, 3). */
export const frameUrl = (id: string, n: 1 | 2 | 3, large = true) =>
  `https://i.ytimg.com/vi/${id}/${large ? `maxres${n}` : `hq${n}`}.jpg`

export const posterUrl = (id: string, large = true) =>
  `https://i.ytimg.com/vi/${id}/${large ? 'maxresdefault' : 'hqdefault'}.jpg`
