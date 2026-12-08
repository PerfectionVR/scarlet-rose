import { ImageResponse } from 'next/og'

export const alt = 'The Order of the Scarlet Rose'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const PETAL = 'M60 20 C73 32 74 49 60 60 C46 49 47 32 60 20 Z'
const INNER_PETAL = 'M60 34 C68 41 68 52 60 60 C52 52 52 41 60 34 Z'

/** The card shown when the site is shared: the sigil, the name, the creed. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#070508',
        backgroundImage: 'radial-gradient(circle at 50% 0%, #3a0b18 0%, #070508 65%)',
        color: '#fdf2f4',
      }}
    >
      <svg width="190" height="190" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="55" fill="none" stroke="#f1b9c5" strokeOpacity="0.28" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={`o${angle}`}
            d={PETAL}
            fill="#c22a4b"
            stroke="#fdf2f4"
            strokeOpacity="0.25"
            strokeWidth="0.6"
            transform={`rotate(${angle} 60 60)`}
          />
        ))}
        {[36, 108, 180, 252, 324].map((angle) => (
          <path
            key={`i${angle}`}
            d={INNER_PETAL}
            fill="#7a142d"
            stroke="#f9dde3"
            strokeOpacity="0.3"
            strokeWidth="0.5"
            transform={`rotate(${angle} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="5.5" fill="#2a0610" stroke="#ff7a45" strokeOpacity="0.55" />
        <circle cx="60" cy="60" r="2" fill="#ff7a45" fillOpacity="0.7" />
      </svg>
      <div style={{ marginTop: 44, fontSize: 68, letterSpacing: -1 }}>
        The Order of the Scarlet Rose
      </div>
      <div style={{ marginTop: 22, fontSize: 28, color: '#f1b9c5', opacity: 0.75 }}>
        What is ugly, we unmake. What is precious, we keep.
      </div>
    </div>,
    size,
  )
}
