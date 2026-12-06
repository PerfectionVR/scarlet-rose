import { useId } from 'react'

type SigilProps = {
  className?: string
  /** Adds the slow breathing glow behind the rose. */
  animated?: boolean
}

const PETAL = 'M60 20 C73 32 74 49 60 60 C46 49 47 32 60 20 Z'
const INNER_PETAL = 'M60 34 C68 41 68 52 60 60 C52 52 52 41 60 34 Z'

/** The Order's sigil: an original five-petal rose inside a ring. */
export function Sigil({ className, animated = false }: SigilProps) {
  const id = useId().replace(/:/g, '')
  const petal = `petal-${id}`
  const glow = `glow-${id}`

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Sigil of the Scarlet Rose"
    >
      <defs>
        <linearGradient id={petal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1b9c5" />
          <stop offset="45%" stopColor="#c22a4b" />
          <stop offset="100%" stopColor="#520d1f" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0%" stopColor="#c22a4b" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#c22a4b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle
        cx="60"
        cy="60"
        r="58"
        fill={`url(#${glow})`}
        className={animated ? 'origin-center animate-bloom [transform-box:fill-box]' : undefined}
      />
      <circle cx="60" cy="60" r="55" fill="none" stroke="#f1b9c5" strokeOpacity="0.28" />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="#f1b9c5"
        strokeOpacity="0.12"
        strokeDasharray="1 5"
      />

      <g fill={`url(#${petal})`} stroke="#fdf2f4" strokeOpacity="0.25" strokeWidth="0.6">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path key={`o${angle}`} d={PETAL} transform={`rotate(${angle} 60 60)`} />
        ))}
      </g>
      <g fill="#7a142d" stroke="#f9dde3" strokeOpacity="0.3" strokeWidth="0.5">
        {[36, 108, 180, 252, 324].map((angle) => (
          <path key={`i${angle}`} d={INNER_PETAL} transform={`rotate(${angle} 60 60)`} />
        ))}
      </g>

      {/* The heart of the rose. It burns a little hotter than a rose should. */}
      <circle cx="60" cy="60" r="5.5" fill="#2a0610" stroke="#ff7a45" strokeOpacity="0.55" />
      <circle cx="60" cy="60" r="2" fill="#ff7a45" fillOpacity="0.7" />
    </svg>
  )
}
