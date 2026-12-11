import { useState, type ImgHTMLAttributes } from 'react'

interface StillProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string
  /** Used when the large frame is missing (YouTube then serves a 120px placeholder). */
  fallback: string
}

/** A YouTube still that drops to the smaller frame when the large one does not exist. */
export function Still({ src, fallback, onLoad, ...props }: StillProps) {
  const [url, setUrl] = useState(src)
  return (
    <img
      {...props}
      src={url}
      referrerPolicy="no-referrer"
      onLoad={(event) => {
        if (url !== fallback && event.currentTarget.naturalWidth <= 120) setUrl(fallback)
        onLoad?.(event)
      }}
      onError={() => url !== fallback && setUrl(fallback)}
    />
  )
}
