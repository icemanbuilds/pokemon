import { Play } from 'lucide-react'
import { useState } from 'react'

import { Still } from '@/components/media/Still'
import { frameUrl, posterUrl, type GameMedia as Media } from '@/data/media'

/**
 * Video first, screenshots underneath. The YouTube player only loads after a tap,
 * so opening a game stays quick on a phone.
 */
export function GameMedia({ media, title }: { media: Media; title: string }) {
  const [playing, setPlaying] = useState(false)
  const [still, setStill] = useState<1 | 2 | 3 | null>(null)
  const frames = [1, 2, 3] as const

  return (
    <div className="media">
      <div className="media-stage">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${media.video}?start=${media.start}&autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`${title}: ${media.videoTitle}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <>
            {still ? (
              <Still
                key={still}
                src={frameUrl(media.stills, still)}
                fallback={frameUrl(media.stills, still, false)}
                alt={`${title} gameplay screenshot ${still}`}
              />
            ) : (
              <Still src={posterUrl(media.video)} fallback={posterUrl(media.video, false)} alt="" />
            )}
            <button type="button" className="media-play" onClick={() => setPlaying(true)}>
              <span className="media-play-icon" aria-hidden="true">
                <Play className="size-5 translate-x-px" fill="currentColor" />
              </span>
              <span>
                <span className="media-play-label">Watch gameplay</span>
                {media.videoTitle}
              </span>
            </button>
          </>
        )}
      </div>

      <div className="media-strip" role="group" aria-label="Gameplay screenshots">
        {frames.map((n) => (
          <button
            key={n}
            type="button"
            className="media-thumb"
            aria-pressed={still === n && !playing}
            onClick={() => {
              setPlaying(false)
              setStill(n)
            }}
          >
            <Still
              src={frameUrl(media.stills, n, false)}
              fallback={frameUrl(media.stills, n, false)}
              alt={`Screenshot ${n}`}
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
