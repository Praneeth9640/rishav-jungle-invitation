/**
 * Closed safari envelope gate — matches Cloud's watercolor screenshot.
 * Reveal phases mirror vasanthi-pavan.vercel.app:
 * closed → ignite → seamGlow → lifting → dissolve → gone
 */
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'

type GatePhase = 'closed' | 'ignite' | 'seamGlow' | 'lifting' | 'dissolve' | 'gone'

type SoundGateProps = {
  onRevealStart: () => void
  onDissolveStart: () => void
  onOpened: () => void
}

const TIMING = {
  seamGlow: 850,
  lifting: 2050,
  dissolve: 4350,
  done: 5450,
} as const

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]
const EASE_LIFT: [number, number, number, number] = [0.3, 0.06, 0.24, 1]

export function SoundGate({ onRevealStart, onDissolveStart, onOpened }: SoundGateProps) {
  const reduced = !!useReducedMotion()
  const [phase, setPhase] = useState<GatePhase>('closed')
  const started = useRef(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const img = new Image()
    img.src = '/images/closed-invite.png'
    return () => {
      for (const id of timers.current) window.clearTimeout(id)
      timers.current = []
    }
  }, [])

  const handleOpen = useCallback(() => {
    if (phase !== 'closed' || started.current) return
    started.current = true
    onRevealStart()

    if (reduced) {
      onDissolveStart()
      setPhase('gone')
      onOpened()
      return
    }

    setPhase('ignite')
    timers.current = [
      window.setTimeout(() => setPhase('seamGlow'), TIMING.seamGlow),
      window.setTimeout(() => setPhase('lifting'), TIMING.lifting),
      window.setTimeout(() => {
        setPhase('dissolve')
        onDissolveStart()
      }, TIMING.dissolve),
      window.setTimeout(() => {
        setPhase('gone')
        onOpened()
      }, TIMING.done),
    ]
  }, [phase, reduced, onRevealStart, onDissolveStart, onOpened])

  if (phase === 'gone') return null

  const opening = phase !== 'closed'
  const glowing = phase === 'seamGlow' || phase === 'lifting' || phase === 'dissolve'
  const lifting = phase === 'lifting' || phase === 'dissolve'
  const dissolving = phase === 'dissolve'

  const flapRotateX =
    phase === 'dissolve' ? 118 : phase === 'lifting' ? 78 : phase === 'seamGlow' ? 8 : 0
  const flapDuration =
    phase === 'dissolve' ? 1.15 : phase === 'lifting' ? 2.15 : phase === 'seamGlow' ? 1.05 : 0.4

  return (
    <AnimatePresence>
      <motion.div
        key="gate"
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-3 sm:px-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        initial={{ opacity: 1 }}
        animate={{ opacity: dissolving ? 0 : 1 }}
        transition={{ duration: dissolving ? 1.08 : 0.2, ease: EASE_OUT }}
      >
        <div className="absolute inset-0 bg-[#f7f3ea]" aria-hidden />
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              'radial-gradient(ellipse 90% 60% at 50% 42%, rgba(255,252,244,0.85), transparent 72%)',
          }}
        />

        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={opening}
          aria-label="Open invitation"
          aria-describedby="gate-hint"
          className="relative w-full max-w-[min(94vw,560px)] border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d6b4f] disabled:cursor-default"
          style={{
            perspective: 'clamp(900px, 160dvh, 1600px)',
            perspectiveOrigin: '50% 42%',
            pointerEvents: phase === 'closed' ? 'auto' : 'none',
          }}
          initial={{ opacity: 0, y: 22, scale: 0.97 }}
          animate={
            dissolving
              ? { opacity: 0, scale: 1.12, y: -28, filter: 'blur(10px)' }
              : lifting
                ? { opacity: 1, scale: 1.04, y: -8, filter: 'blur(0px)' }
                : { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
          }
          transition={
            dissolving
              ? { duration: 1.05, ease: EASE_OUT }
              : lifting
                ? { duration: 2.1, ease: EASE_OUT }
                : { duration: 0.7, delay: 0.08, ease: EASE_OUT }
          }
          whileHover={opening ? undefined : { scale: 1.012, y: -2 }}
          whileTap={opening ? undefined : { scale: 0.988 }}
        >
          <div className="relative w-full" style={{ transformStyle: 'preserve-3d' }}>
            {/* Main closed artwork */}
            <div className="relative overflow-hidden rounded-[0.35rem]">
              <img
                src="/images/closed-invite.png"
                alt="Safari invitation envelope with jungle friends"
                className="block h-auto w-full select-none"
                draggable={false}
              />

              {/* Cover painted flap on the base so the 3D flap can lift away */}
              <motion.div
                className="pointer-events-none absolute inset-x-[10%] top-[25%] z-10 h-[36%]"
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: lifting ? 1 : glowing ? 0.45 : 0 }}
                transition={{ duration: 0.85, ease: EASE_OUT }}
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'radial-gradient(ellipse at 50% 18%, #fff8e0 0%, #f3c56a 38%, #c8843a 70%, #8a5424 100%)',
                  boxShadow: 'inset 0 8px 18px rgba(255,248,220,0.45)',
                }}
              />

              {/* Soft cavity bloom around the open mouth */}
              <motion.div
                className="pointer-events-none absolute inset-[16%_8%_24%] z-[11] rounded-sm"
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{
                  opacity: lifting ? 0.7 : glowing ? 0.25 : 0,
                }}
                transition={{ duration: 1.2, ease: EASE_OUT }}
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 40%, rgba(255,250,230,0.9) 0%, rgba(245,186,90,0.35) 45%, transparent 75%)',
                }}
              />

              {/* 3D flap — clipped V matching the painted flap region */}
              <motion.div
                className="pointer-events-none absolute inset-x-[10%] top-[25%] z-20 h-[36%] overflow-visible"
                aria-hidden
                style={{
                  transformOrigin: '50% 0%',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                }}
                initial={{ rotateX: 0 }}
                animate={{ rotateX: flapRotateX }}
                transition={{ duration: flapDuration, ease: dissolving ? 'easeOut' : EASE_LIFT }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                >
                  <img
                    src="/images/closed-invite.png"
                    alt=""
                    className="pointer-events-none absolute left-[-11.1%] top-[-69.4%] h-[278%] w-[122.2%] max-w-none select-none"
                    draggable={false}
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,252,245,0.18) 0%, rgba(255,248,236,0.06) 50%, rgba(60,40,20,0.1) 100%)',
                    }}
                  />
                </div>

                {/* Flap underside when open */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    transform: 'rotateX(180deg)',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    background:
                      'linear-gradient(180deg, #f3ebe0 0%, #e8dccb 50%, #d9c9b4 100%)',
                  }}
                />
              </motion.div>

              {/* Soft mint glow over the painted wax seal (no letter overlay) */}
              <motion.div
                className="pointer-events-none absolute left-1/2 top-[52%] z-30 -translate-x-1/2"
                aria-hidden
                animate={
                  dissolving
                    ? { opacity: 0, scale: 1.55, y: -22 }
                    : lifting
                      ? { opacity: 0.2, scale: 1.25, y: -12 }
                      : glowing
                        ? { opacity: [0.55, 0.95, 0.55], scale: [1, 1.12, 1], y: 0 }
                        : phase === 'ignite'
                          ? { opacity: [0.4, 1, 0.7], scale: [0.92, 1.08, 1], y: 0 }
                          : { opacity: 0, scale: 1, y: 0 }
                }
                transition={
                  glowing && !lifting
                    ? { duration: 1.1, repeat: 1, ease: 'easeInOut' }
                    : { duration: lifting ? 1.5 : 0.45, ease: EASE_OUT }
                }
              >
                <div
                  className="h-[clamp(2.8rem,8.5vw,3.6rem)] w-[clamp(2.8rem,8.5vw,3.6rem)]"
                  style={{
                    borderRadius: '58% 42% 55% 45% / 52% 48% 55% 45%',
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(200,232,212,0.85) 0%, rgba(157,207,176,0.35) 48%, transparent 72%)',
                    boxShadow: '0 0 28px 10px rgba(157,207,176,0.45)',
                  }}
                />
              </motion.div>
            </div>

            <div
              className="pointer-events-none absolute inset-x-[12%] -bottom-4 h-7 rounded-[100%] bg-[#3c2814]/16 blur-xl"
              aria-hidden
            />
          </div>

          <h1 id="gate-title" className="sr-only">
            You&apos;re invited — Rishav Sahasrapad
          </h1>
        </motion.button>

        <p id="gate-hint" className="sr-only">
          {opening ? 'Opening the invitation' : 'Click the envelope to open'}
        </p>
      </motion.div>
    </AnimatePresence>
  )
}
