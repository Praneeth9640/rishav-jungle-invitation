/**
 * Closed safari envelope gate — HTML/CSS envelope inspired by the design
 * reference (not a pasted screenshot). Reveal phases mirror
 * vasanthi-pavan.vercel.app:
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

const PEEK_ANIMALS = [
  { src: '/images/openmoji/elephant.svg', rot: -10, size: 'w-[3.35rem] sm:w-[3.85rem]' },
  { src: '/images/openmoji/lion.svg', rot: -4, size: 'w-[3.55rem] sm:w-[4.05rem]' },
  { src: '/images/openmoji/giraffe.svg', rot: 2, size: 'w-[3.7rem] sm:w-[4.2rem]' },
  { src: '/images/openmoji/monkey.svg', rot: 5, size: 'w-[3.35rem] sm:w-[3.85rem]' },
  { src: '/images/openmoji/zebra.svg', rot: 11, size: 'w-[3.45rem] sm:w-[3.95rem]' },
] as const

export function SoundGate({ onRevealStart, onDissolveStart, onOpened }: SoundGateProps) {
  const reduced = !!useReducedMotion()
  const [phase, setPhase] = useState<GatePhase>('closed')
  const started = useRef(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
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
              'radial-gradient(ellipse 90% 60% at 50% 42%, rgba(255,252,244,0.9), transparent 72%), radial-gradient(ellipse 50% 40% at 18% 78%, rgba(167,201,154,0.22), transparent 60%), radial-gradient(ellipse 45% 35% at 86% 18%, rgba(212,163,115,0.16), transparent 55%)',
          }}
        />

        {/* Soft stage foliage accents */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] opacity-40"
          aria-hidden
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 12% 100%, rgba(90,140,100,0.35), transparent 55%), radial-gradient(ellipse 70% 60% at 88% 100%, rgba(70,120,85,0.28), transparent 50%)',
          }}
        />

        <motion.img
          src="/images/openmoji/butterfly.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-[7%] top-[10%] w-8 opacity-80 sm:left-[12%] sm:w-11"
          animate={opening || reduced ? undefined : { y: [0, -10, 0], rotate: [-8, 8, -8] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.img
          src="/images/openmoji/parrot.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-[6%] top-[11%] w-9 opacity-85 sm:right-[11%] sm:w-12"
          animate={opening || reduced ? undefined : { y: [0, -8, 0], rotate: [5, -5, 5] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={opening}
          aria-label="Open invitation"
          aria-describedby="gate-hint"
          className="relative w-full max-w-[min(92vw,420px)] border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d6b4f] disabled:cursor-default"
          style={{
            perspective: 'clamp(900px, 160dvh, 1600px)',
            perspectiveOrigin: '50% 38%',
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
            {/* Peeking animals above the flap */}
            <div
              className="relative z-30 mb-[-1.85rem] flex h-[4.75rem] items-end justify-center sm:mb-[-2.1rem] sm:h-[5.4rem]"
              aria-hidden
            >
              {PEEK_ANIMALS.map((animal, i) => (
                <motion.img
                  key={animal.src}
                  src={animal.src}
                  alt=""
                  className={`-mx-1 drop-shadow-md ${animal.size}`}
                  style={{
                    rotate: `${animal.rot}deg`,
                    zIndex: i === 1 || i === 2 ? 3 : 1,
                  }}
                  animate={
                    opening || reduced
                      ? { y: lifting ? -18 : 0, opacity: dissolving ? 0 : 1 }
                      : { y: [0, -5, 0] }
                  }
                  transition={
                    opening
                      ? { duration: 0.9, ease: EASE_OUT }
                      : {
                          duration: 3.1 + i * 0.28,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.1,
                        }
                  }
                />
              ))}
            </div>

            {/* Envelope body */}
            <div
              className="relative overflow-hidden rounded-[1.15rem] border border-[#ebe3d6] bg-[#fffdf9] shadow-[0_28px_64px_-26px_rgba(60,40,20,0.4)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Pocket / body under flap */}
              <div className="relative h-[13.5rem] bg-gradient-to-b from-[#faf6ef] to-[#f3ebe0] sm:h-[15rem]">
                {/* Soft cavity bloom when opening */}
                <motion.div
                  className="pointer-events-none absolute inset-[10%_8%_18%] z-[5] rounded-sm"
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: lifting ? 0.75 : glowing ? 0.28 : 0,
                  }}
                  transition={{ duration: 1.2, ease: EASE_OUT }}
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 35%, rgba(255,250,230,0.95) 0%, rgba(245,186,90,0.32) 48%, transparent 78%)',
                  }}
                />

                {/* Cover triangle so 3D flap can lift away cleanly */}
                <motion.div
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[7.25rem] sm:h-[8.1rem]"
                  aria-hidden
                  initial={{ opacity: 0 }}
                  animate={{ opacity: lifting ? 1 : glowing ? 0.5 : 0 }}
                  transition={{ duration: 0.85, ease: EASE_OUT }}
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    background:
                      'radial-gradient(ellipse at 50% 18%, #fff8e0 0%, #f3c56a 38%, #c8843a 70%, #8a5424 100%)',
                    boxShadow: 'inset 0 8px 18px rgba(255,248,220,0.45)',
                  }}
                />

                {/* 3D flap */}
                <motion.div
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[7.25rem] overflow-visible sm:h-[8.1rem]"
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
                      background: 'linear-gradient(180deg, #ffffff 0%, #f7f1e8 72%, #efe6d8 100%)',
                      boxShadow: '0 10px 22px rgba(60,40,20,0.08)',
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(255,252,245,0.35) 0%, rgba(255,248,236,0.08) 55%, rgba(60,40,20,0.06) 100%)',
                      }}
                    />
                    <p className="absolute inset-x-0 top-[32%] text-center font-[family-name:var(--font-script)] text-[1.85rem] leading-none text-[#3d2c1e] sm:top-[34%] sm:text-[2.15rem]">
                      You&apos;re invited
                    </p>
                  </div>

                  {/* Flap underside */}
                  <div
                    className="absolute inset-0"
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                      transform: 'rotateX(180deg)',
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      background: 'linear-gradient(180deg, #f3ebe0 0%, #e8dccb 50%, #d9c9b4 100%)',
                    }}
                  />
                </motion.div>

                {/* Mint wax seal — no letter */}
                <motion.div
                  className="pointer-events-none absolute left-1/2 top-[6.05rem] z-30 -translate-x-1/2 sm:top-[6.75rem]"
                  aria-hidden
                  animate={
                    dissolving
                      ? { opacity: 0, scale: 1.55, y: -22 }
                      : lifting
                        ? { opacity: 0.25, scale: 1.22, y: -12 }
                        : glowing
                          ? { opacity: 1, scale: [1, 1.1, 1], y: 0 }
                          : phase === 'ignite'
                            ? { opacity: 1, scale: [0.94, 1.08, 1], y: 0 }
                            : { opacity: 1, scale: [1, 1.045, 1], y: 0 }
                  }
                  transition={
                    glowing && !lifting
                      ? { duration: 1.1, repeat: 1, ease: 'easeInOut' }
                      : phase === 'closed'
                        ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: lifting ? 1.5 : 0.45, ease: EASE_OUT }
                  }
                >
                  <div
                    className="relative flex h-[3.35rem] w-[3.35rem] items-center justify-center sm:h-[3.75rem] sm:w-[3.75rem]"
                    style={{
                      borderRadius: '58% 42% 55% 45% / 52% 48% 55% 45%',
                      background:
                        'radial-gradient(circle at 32% 28%, #c8e8d4 0%, #9dcfb0 42%, #7fb896 78%, #6aa482 100%)',
                      boxShadow:
                        glowing || phase === 'ignite'
                          ? '0 0 28px 10px rgba(157,207,176,0.55), 0 8px 18px rgba(60,40,20,0.22)'
                          : '0 8px 18px rgba(60,40,20,0.22), inset 0 1px 0 rgba(255,255,255,0.45)',
                    }}
                  >
                    <span
                      className="absolute inset-[-3px] rounded-[inherit] ring-[4px] ring-[#fffdf9]"
                      style={{ borderRadius: 'inherit' }}
                    />
                    {/* subtle wax texture — no letter */}
                    <span
                      className="absolute inset-[18%] opacity-35"
                      style={{
                        borderRadius: 'inherit',
                        background:
                          'radial-gradient(circle at 40% 35%, rgba(255,255,255,0.55), transparent 60%)',
                      }}
                    />
                  </div>
                </motion.div>

                {/* Bottom accents: SAFARI sign + tiger cub */}
                <div className="absolute inset-x-0 bottom-3 z-[15] flex items-end justify-between px-4 sm:bottom-4 sm:px-5">
                  <div className="flex flex-col items-center" aria-hidden>
                    <div
                      className="rounded-[0.35rem] border border-[#c9853a]/40 bg-[#f0a84b] px-2 py-0.5 text-[0.62rem] font-bold tracking-[0.12em] text-[#3d2a12] shadow-sm sm:text-[0.7rem]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      SAFARI →
                    </div>
                    <div className="mt-0.5 h-5 w-[3px] rounded-full bg-[#8b5a2b]/70 sm:h-6" />
                  </div>
                  <motion.img
                    src="/images/openmoji/tiger.svg"
                    alt=""
                    aria-hidden
                    className="mb-0.5 w-11 drop-shadow-sm sm:w-12"
                    animate={opening || reduced ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>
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

        <p
          id="gate-hint"
          className="relative z-10 mt-5 text-center text-sm text-[#7a6a58] sm:mt-6 sm:text-[0.95rem]"
        >
          {opening ? 'Opening the invitation…' : 'Click the envelope to open'}
        </p>
      </motion.div>
    </AnimatePresence>
  )
}
