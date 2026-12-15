import { useMemo } from 'react'

function mulberry(seed) {
  let a = seed >>> 0 || 1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Floating warm golden light motes + scene-specific living atmosphere. */
export function AmbientEffects({ sceneId }) {
  const motes = useMemo(() => {
    const r = mulberry(19)
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: 6 + r() * 88,
      top: 8 + r() * 76,
      size: 0.7 + r() * 1.4,
      delay: (r() * 5).toFixed(2),
      dur: (5 + r() * 4).toFixed(2),
    }))
  }, [])

  const petals = useMemo(() => {
    const r = mulberry(43)
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: 8 + r() * 84,
      delay: (r() * 7).toFixed(2),
      dur: (8 + r() * 4).toFixed(2),
      size: 1.4 + r() * 1.1,
    }))
  }, [])

  const isFestivePetals = sceneId === 'mehndi' || sceneId === 'haldi' || sceneId === 'wedding'
  const petalColor = sceneId === 'haldi' ? '#f4a91e' : sceneId === 'mehndi' ? '#f4dcd6' : '#c9333f'

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle golden sunbeam shimmer in upper temple area */}
      {(sceneId === 'ganesh' || sceneId === 'bride' || sceneId === 'groom' || sceneId === 'wedding') && (
        <div
          className="absolute -top-[10%] left-[10%] h-[75%] w-[85%] opacity-35 mix-blend-screen"
          style={{
            background: 'radial-gradient(ellipse at 35% 15%, rgba(255,244,200,0.65) 0%, rgba(255,222,150,0.18) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Floating warm dust / bokeh motes */}
      {motes.map((m) => (
        <span
          key={m.id}
          className="absolute animate-mote rounded-full"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: `${m.size}cqw`,
            height: `${m.size}cqw`,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.dur}s`,
            background: 'radial-gradient(circle, rgba(255,245,205,0.95) 0%, rgba(255,214,130,0.45) 45%, transparent 72%)',
          }}
        />
      ))}

      {/* Gentle drifting flower petals on ceremony scenes */}
      {isFestivePetals &&
        petals.map((p) => (
          <span
            key={p.id}
            className="absolute top-0 animate-petal rounded-[60%_40%_65%_35%]"
            style={{
              left: `${p.left}%`,
              width: `${p.size}cqw`,
              height: `${p.size * 0.72}cqw`,
              backgroundColor: petalColor,
              opacity: 0.7,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
            }}
          />
        ))}

      {/* Sacred Havan fire ambient flicker & rising embers on Wedding scene */}
      {sceneId === 'wedding' && (
        <>
          <div
            className="absolute left-[50%] top-[73%] h-[22%] w-[36%] animate-fire-glow rounded-full mix-blend-screen"
            style={{
              background: 'radial-gradient(circle, rgba(255,196,92,0.55) 0%, rgba(255,130,36,0.22) 48%, transparent 72%)',
            }}
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="absolute animate-ember rounded-full bg-[#ffdf85]"
              style={{
                left: `${61 + (i % 3) * 3.5}%`,
                top: `${82 - (i % 2) * 2}%`,
                width: '0.75cqw',
                height: '0.75cqw',
                animationDelay: `${i * 0.55}s`,
              }}
            />
          ))}
        </>
      )}
    </div>
  )
}
