import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { invite, media } from '../data'
import { useScenePager } from '../useScenePager'
import { AmbientEffects } from './AmbientEffects'
import {
  BrideOverlay,
  GaneshOverlay,
  GroomOverlay,
  HaldiOverlay,
  MehndiOverlay,
  ReceptionOverlay,
  SangeetOverlay,
  WeddingOverlay,
} from './CardOverlays'

const OVERLAYS = {
  ganesh: GaneshOverlay,
  bride: BrideOverlay,
  groom: GroomOverlay,
  mehndi: MehndiOverlay,
  haldi: HaldiOverlay,
  sangeet: SangeetOverlay,
  wedding: WeddingOverlay,
  reception: ReceptionOverlay,
}

function buildScenes() {
  const list = [
    {
      id: 'intro',
      name: 'Welcome',
      image: invite.cover.image,
      data: invite.cover,
    },
  ]
  const order = ['ganesh', 'bride', 'groom', 'mehndi', 'haldi', 'sangeet', 'wedding', 'reception']
  for (const key of order) {
    const item = invite[key]
    if (item && item.enabled !== false) {
      list.push({
        id: key,
        name: item.navName || key,
        image: item.image,
        data: item,
      })
    }
  }
  return list
}

function corridorForTransition(fromId, toId) {
  if (toId === 'reception') return { kind: 'arch', src: media.corridors.arch, flip: false }
  if (fromId === 'groom' || toId === 'mehndi') return { kind: 'pan', src: media.corridors.hall, flip: false }
  if (fromId === 'haldi' || fromId === 'sangeet' || toId === 'wedding') {
    return { kind: 'pan', src: media.corridors.marigold, flip: fromId === 'sangeet' }
  }
  return { kind: 'pan', src: media.corridors.pillars, flip: fromId === 'bride' }
}

/** Images in the order the guest meets them, so the next page is always downloaded first. */
function imagesInVisitOrder(scenes) {
  const { doorFrame, doorLeft, doorRight, pillar } = media.elements
  const list = [doorFrame, doorLeft, doorRight]
  scenes.forEach((scene, i) => {
    if (i >= 2) list.push(corridorForTransition(scenes[i - 1].id, scene.id).src, pillar)
    if (i >= 1) list.push(scene.image)
  })
  return [...new Set(list)]
}

/** Intro aerial temple zooming toward the sanctum doorway. */
function IntroScene({ scene, t, onReady }) {
  const scale = useTransform(t, [0, 0.72, 1], [1, 2.05, 2.4])
  const opacity = useTransform(t, [0, 0.45, 0.72], [1, 1, 0])

  return (
    <motion.div className="absolute inset-0 will-change-transform" style={{ scale, opacity, transformOrigin: '50% 48%', zIndex: 5 }}>
      <img
        src={scene.image}
        alt={invite.cover.couple}
        fetchPriority="high"
        onLoad={onReady}
        onError={onReady}
        className="h-full w-full animate-breathe object-cover select-none"
        draggable={false}
      />
      <AmbientEffects sceneId="intro" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
    </motion.div>
  )
}

/** 3D wooden temple doors framed by carved sandstone portal that part open between Scene 0 and Scene 1. */
function TempleDoors({ t }) {
  const opacity = useTransform(t, [0.3, 0.46, 0.9, 1.05], [0, 1, 1, 0])
  const frameScale = useTransform(t, [0.34, 0.64, 1.05], [0.88, 1, 1.42])
  const leftRotate = useTransform(t, [0.5, 0.92], [0, 102])
  const rightRotate = useTransform(t, [0.5, 0.92], [0, -102])

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      style={{ opacity, scale: frameScale, perspective: '1100px', zIndex: 25 }}
      aria-hidden="true"
    >
      {/* Left & Right wooden door leaves nested behind the sandstone portal frame */}
      <div className="absolute left-[13.4%] top-[20.8%] h-[70.4%] w-[73.2%]" style={{ transformStyle: 'preserve-3d' }}>
        <motion.img
          src={media.elements.doorLeft}
          alt=""
          draggable={false}
          className="absolute left-0 top-0 h-full w-[50.3%] object-cover will-change-transform"
          style={{ rotateY: leftRotate, transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
        />
        <motion.img
          src={media.elements.doorRight}
          alt=""
          draggable={false}
          className="absolute right-0 top-0 h-full w-[49.7%] object-cover will-change-transform"
          style={{ rotateY: rightRotate, transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
        />
      </div>
      {/* Carved stone doorway surround */}
      <img src={media.elements.doorFrame} alt="" draggable={false} className="relative h-full w-full object-cover" />
    </motion.div>
  )
}

/** One ceremony scene layer with horizontal camera glide and live editable card overlay. */
function CeremonyScene({ scene, index, total, t, cardActive }) {
  const local = useTransform(t, (v) => v - index)

  const opacity = useTransform(
    local,
    index === 1 ? [-0.62, -0.4, 0, 0.34, 0.56] : [-0.64, -0.42, 0, 0.34, 0.56],
    [0, 1, 1, 1, 0]
  )
  const x = useTransform(
    local,
    index === 1 ? [-0.6, 0, 0.14, 0.56] : [-0.64, -0.14, 0, 0.14, 0.56],
    index === 1 ? ['0%', '0%', '0%', '-18%'] : ['18%', '0%', '0%', '0%', '-18%']
  )
  const scale = useTransform(
    local,
    index === 1 ? [-0.62, 0, 0.56] : [-0.64, 0, 0.56],
    index === 1 ? [0.92, 1, 1.04] : [1.03, 1, 1.04]
  )
  const pointerEvents = useTransform(local, (v) => (Math.abs(v) < 0.35 ? 'auto' : 'none'))

  const Overlay = OVERLAYS[scene.id]

  return (
    <motion.div
      className="absolute inset-0 will-change-transform"
      style={{
        opacity,
        x,
        scale,
        pointerEvents,
        zIndex: index === total - 1 ? 12 : 10,
      }}
    >
      <img src={scene.image} alt={scene.name} draggable={false} className="h-full w-full object-cover select-none" />
      <AmbientEffects sceneId={scene.id} />
      {Overlay ? <Overlay data={scene.data} active={cardActive} /> : null}
    </motion.div>
  )
}

/** Midground temple corridor pan / floral arch zoom + foreground parallax carved pillar sweep. */
function TransitionCorridor({ fromScene, toScene, fromIndex, t }) {
  const local = useTransform(t, (v) => v - fromIndex)
  const spec = useMemo(() => corridorForTransition(fromScene.id, toScene.id), [fromScene.id, toScene.id])

  const opacity = useTransform(local, [0.14, 0.32, 0.68, 0.86], [0, 1, 1, 0])
  const panX = useTransform(local, [0.14, 0.86], spec.kind === 'arch' ? ['0%', '0%'] : ['15%', '-15%'])
  const bgScale = useTransform(local, [0.14, 0.86], spec.kind === 'arch' ? [0.98, 1.42] : [1.34, 1.34])

  // Foreground carved sandstone pillar sweeps quickly across in front of the corridor
  const pillarX = useTransform(local, [0.14, 0.86], ['145%', '-145%'])
  const pillarOpacity = useTransform(local, [0.12, 0.24, 0.76, 0.88], [0, 1, 1, 0])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ zIndex: 20 }} aria-hidden="true">
      <motion.div className="absolute inset-0 will-change-transform" style={{ opacity, x: panX, scale: bgScale }}>
        <img
          src={spec.src}
          alt=""
          draggable={false}
          className="h-full w-full object-cover"
          style={{ transform: spec.flip ? 'scaleX(-1)' : undefined }}
        />
      </motion.div>

      {spec.kind !== 'arch' && (
        <motion.div
          className="absolute -top-[11%] left-0 h-[124%] w-[60%] will-change-transform"
          style={{ x: pillarX, opacity: pillarOpacity, filter: 'drop-shadow(12px 0 24px rgba(20, 10, 2, 0.6))' }}
        >
          <img
            src={media.elements.pillar}
            alt=""
            draggable={false}
            className="h-full w-full object-fill"
            style={{ transform: fromIndex % 2 === 0 ? 'scaleX(-1)' : undefined }}
          />
        </motion.div>
      )}
    </div>
  )
}

export default function ScrollInvite() {
  const scenes = useMemo(() => buildScenes(), [])
  const N = scenes.length
  const audioRef = useRef(null)

  // Open directly on a scene with #n, or ?scene=n (fractions allowed, for previews)
  const [start] = useState(() => {
    const raw = new URLSearchParams(window.location.search).get('scene') ?? window.location.hash.slice(1)
    const n = parseFloat(raw)
    return Number.isFinite(n) && n >= 0 && n <= N - 1 ? n : 0
  })

  const t = useMotionValue(start)
  const pageTo = useScenePager(t, N)

  const [active, setActive] = useState(Math.round(start))
  const [settled, setSettled] = useState(() => (Math.abs(start - Math.round(start)) < 0.22 ? Math.round(start) : -1))
  const [windowRange, setWindowRange] = useState([Math.max(0, Math.floor(start) - 1), Math.min(N - 1, Math.ceil(start) + 1)])
  const [opened, setOpened] = useState(start > 0)
  const [musicOn, setMusicOn] = useState(false)

  // Dynamic page title from data.js
  useEffect(() => {
    document.title = `${invite.cover.couple} — ${invite.cover.kicker}`
  }, [])

  // The cover gets the whole connection first; the other pages start downloading once it is visible
  const [coverReady, setCoverReady] = useState(start > 0)

  useEffect(() => {
    if (!coverReady) return
    const queue = imagesInVisitOrder(scenes)
    const keep = [] // references stay alive so decoded images are ready for the transition
    let stopped = false
    const next = () => {
      const src = !stopped && queue.shift()
      if (!src) return
      const img = new Image()
      img.onload = img.onerror = next
      img.src = src
      keep.push(img)
    }
    next()
    next()
    return () => {
      stopped = true
      keep.length = 0
    }
  }, [scenes, coverReady])

  useMotionValueEvent(t, 'change', (v) => {
    const rounded = Math.min(N - 1, Math.max(0, Math.round(v)))
    setActive(rounded)
    setSettled(Math.abs(v - rounded) < 0.22 ? rounded : -1)
    const lo = Math.max(0, Math.floor(v) - 1)
    const hi = Math.min(N - 1, Math.ceil(v) + 1)
    setWindowRange((prev) => (prev[0] === lo && prev[1] === hi ? prev : [lo, hi]))
    if (v > 0.08 && !opened) setOpened(true)
  })

  const toggleMusic = (wantOn = !musicOn) => {
    const a = audioRef.current
    if (!a) return
    if (wantOn) {
      a.play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false))
    } else {
      a.pause()
      setMusicOn(false)
    }
  }

  const handleOpen = () => {
    setOpened(true)
    toggleMusic(true)
  }

  // Pause the song while the guest is in another app or tab
  useEffect(() => {
    if (!musicOn) return
    const onVisibility = () => {
      const a = audioRef.current
      if (document.hidden) a?.pause()
      else a?.play().catch(() => setMusicOn(false))
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [musicOn])

  const goTo = (i) => {
    setOpened(true)
    pageTo(i)
  }

  const activeScene = scenes[active] || scenes[0]

  return (
    <div className="fixed inset-0">
      <audio ref={audioRef} src={media.music} loop preload="none" />

      {/* Full-screen cinema viewport */}
      <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#1c1009]">
        {/* Soft blurred ambient extension of the current scene (fills tall phones & desktop widescreen) */}
        <img
          src={activeScene.image}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-55 blur-2xl transition-all duration-700"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#1c1009]/30" aria-hidden="true" />

        {/* Exact 9:16 locked storybook stage so background art and card typography never drift */}
        <main
          className="stage-mask-y relative aspect-[9/16] w-[min(100vw,56.25dvh)] max-h-dvh overflow-hidden shadow-[0_0_64px_rgba(0,0,0,0.65)]"
          style={{ containerType: 'size' }}
        >
          {/* Scene 0: Aerial Temple */}
          {windowRange[0] <= 0 && <IntroScene scene={scenes[0]} t={t} onReady={() => setCoverReady(true)} />}

          {/* 3D Temple Doors between Scene 0 and Scene 1 */}
          {coverReady && windowRange[0] <= 1 && <TempleDoors t={t} />}

          {/* Ceremony Scenes (1..N-1) */}
          {scenes.slice(1).map((scene, offset) => {
            const idx = offset + 1
            if (!coverReady || idx < windowRange[0] || idx > windowRange[1]) return null
            return <CeremonyScene key={scene.id} scene={scene} index={idx} total={N} t={t} cardActive={settled === idx} />
          })}

          {/* Corridor pans & parallax pillar sweeps between ceremony scenes (i -> i+1 for i >= 1) */}
          {scenes.slice(1, -1).map((scene, offset) => {
            const idx = offset + 1
            if (!coverReady || idx < windowRange[0] - 1 || idx > windowRange[1]) return null
            return (
              <TransitionCorridor
                key={`${scene.id}->${scenes[idx + 1].id}`}
                fromScene={scene}
                toScene={scenes[idx + 1]}
                fromIndex={idx}
                t={t}
              />
            )
          })}

          {/* Welcome Cover Overlay on Scene 0 */}
          <div
            className={`absolute inset-0 z-30 flex flex-col items-center justify-end pb-[14%] transition-opacity duration-700 ${
              opened ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
          >
            <p className="mb-[1.2cqw] font-caps text-[3.1cqw] tracking-[0.35em] text-[#f8e2b0] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
              {invite.cover.kicker.toUpperCase()}
            </p>
            <h1 className="mb-[1.6cqw] font-script text-[13cqw] leading-none text-[#fff4dc] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {invite.cover.couple}
            </h1>
            {invite.cover.dates ? (
              <p className="mb-[4.5cqw] font-serif text-[3.8cqw] tracking-[0.18em] text-[#f6e4be]/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
                {invite.cover.dates}
              </p>
            ) : null}
            <button
              onClick={handleOpen}
              className="rounded-full border border-[#f3d08a] bg-[#5b171d]/85 px-[7cqw] py-[2.6cqw] font-caps text-[3.3cqw] tracking-[0.25em] text-[#fbe7bd] shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-sm transition active:scale-95"
            >
              {invite.cover.openLabel.toUpperCase()}
            </button>
          </div>

          {/* Scroll cue on first screen after opening */}
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-[4.5%] z-30 flex flex-col items-center text-[#fff4dc] transition-opacity duration-500 ${
              opened && active === 0 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="font-caps text-[2.7cqw] tracking-[0.35em] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
              {invite.cover.scrollHint.toUpperCase()}
            </span>
            <svg viewBox="0 0 24 24" className="mt-[0.8cqw] w-[5.5cqw] animate-hint drop-shadow" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

          {/* Right-edge section progress dots */}
          <nav className="absolute right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col opacity-80" aria-label="Sections">
            {scenes.map((s, i) => (
              <button
                key={s.id}
                onClick={() => goTo(i)}
                aria-label={s.name}
                title={s.name}
                className="flex h-7 w-7 items-center justify-end pr-[1.4cqw]"
              >
                <span
                  className={`h-[1.5cqw] min-h-[6px] w-[1.5cqw] min-w-[6px] rounded-full border border-[#fff3d6]/85 transition-all duration-300 ${
                    active === i ? 'scale-125 bg-[#f3d08a] shadow-[0_0_8px_rgba(243,208,138,0.85)]' : 'bg-black/35'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Top-right music control */}
          <div className="absolute right-[3cqw] top-[3cqw] z-40">
            <RoundButton label={musicOn ? 'Mute music' : 'Play music'} onClick={() => toggleMusic()}>
              {musicOn ? (
                <path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" />
              ) : (
                <path d="M4 9v6h4l5 4V5L8 9H4zm12 .4 1.4-1.4L20 10.6 22.6 8 24 9.4 21.4 12l2.6 2.6-1.4 1.4-2.6-2.6-2.6 2.6-1.4-1.4 2.6-2.6z" />
              )}
            </RoundButton>
          </div>
        </main>
      </div>
    </div>
  )
}

function RoundButton({ label, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-[#f3d08a]/75 bg-[#3b2414]/60 text-[#f8e2b0] backdrop-blur-sm transition active:scale-95"
    >
      <svg viewBox="0 0 24 24" className="w-[52%]" fill="currentColor" aria-hidden="true">
        {children}
      </svg>
    </button>
  )
}
