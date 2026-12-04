/**
 * Safari HTML/CSS envelope gate.
 * Reveal pattern mirrors webgencyinvitations.com/thesacredgarden:
 *   closed overlay → fade (1.4s) + cinematic open stage fade-in (0.8s)
 *   → ~4.8s seal-glow / light-leak / flap sequence
 *   → cinematic fades out (1.4s) to reveal the inside page
 */
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'

type GatePhase = 'closed' | 'cinematic' | 'outro' | 'gone'

type CineBeat = 'idle' | 'glow' | 'leak' | 'lift' | 'bloom'

type SoundGateProps = {
  onRevealStart: () => void
  onDissolveStart: () => void
  onOpened: () => void
}

/** Sacred Garden timings */
const OVERLAY_FADE_MS = 1400
const CINEMATIC_IN_MS = 800
const CINEMATIC_DURATION_MS = 4800
const CINEMATIC_OUT_LEAD_MS = 800
const CINEMATIC_OUT_MS = 1400

const EASE_CSS = [0.25, 0.1, 0.25, 1] as const
const EASE_LIFT = [0.3, 0.06, 0.24, 1] as const

/** Soft photo peeks — watercolor-safari feel, not emoji stickers */
const PEEK_ANIMALS = [
  { src: '/animals/photos/elephant.jpg', alt: 'Elephant', rot: -10, size: 'w-[3.15rem] sm:w-[3.65rem]' },
  { src: '/animals/photos/lion.jpg', alt: 'Lion', rot: -4, size: 'w-[3.35rem] sm:w-[3.85rem]' },
  { src: '/animals/photos/giraffe.jpg', alt: 'Giraffe', rot: 2, size: 'w-[3.5rem] sm:w-[4rem]' },
  { src: '/animals/photos/monkey.jpg', alt: 'Monkey', rot: 5, size: 'w-[3.15rem] sm:w-[3.65rem]' },
  { src: '/animals/photos/zebra.jpg', alt: 'Zebra', rot: 11, size: 'w-[3.25rem] sm:w-[3.75rem]' },
] as const

export function SoundGate({ onRevealStart, onDissolveStart, onOpened }: SoundGateProps) {
  const reduced = !!useReducedMotion()
  const [phase, setPhase] = useState<GatePhase>('closed')
  const [beat, setBeat] = useState<CineBeat>('idle')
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

    setPhase('cinematic')
    setBeat('glow')

    const outroAt = CINEMATIC_DURATION_MS - CINEMATIC_OUT_LEAD_MS
    timers.current = [
      window.setTimeout(() => setBeat('leak'), 1200),
      window.setTimeout(() => setBeat('lift'), 2400),
      window.setTimeout(() => setBeat('bloom'), 3400),
      window.setTimeout(() => {
        setPhase('outro')
        onDissolveStart()
      }, outroAt),
      window.setTimeout(() => {
        setPhase('gone')
        onOpened()
      }, outroAt + CINEMATIC_OUT_MS),
    ]
  }, [phase, reduced, onRevealStart, onDissolveStart, onOpened])

  if (phase === 'gone') return null

  const showClosed = phase === 'closed' || phase === 'cinematic'
  const showCinematic = phase === 'cinematic' || phase === 'outro'
  const outro = phase === 'outro'

  return (
    <AnimatePresence>
      <motion.div
        key="gate-root"
        className="fixed inset-0 z-[100] overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
      >
        <AnimatePresence>
          {showClosed && (
            <motion.div
              key="closed"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center px-3 sm:px-5"
              style={{ background: '#f7f3ea', cursor: phase === 'closed' ? 'pointer' : 'default' }}
              initial={{ opacity: 1 }}
              animate={{
                opacity: phase === 'cinematic' ? 0 : 1,
                pointerEvents: phase === 'cinematic' ? 'none' : 'auto',
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: OVERLAY_FADE_MS / 1000, ease: EASE_CSS }}
              onClick={phase === 'closed' ? handleOpen : undefined}
              onKeyDown={
                phase === 'closed'
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleOpen()
                      }
                    }
                  : undefined
              }
              role={phase === 'closed' ? 'button' : undefined}
              tabIndex={phase === 'closed' ? 0 : -1}
              aria-label={phase === 'closed' ? 'Open invitation' : undefined}
            >
              <StageWash />

              <CornerCritter
                src="/animals/photos/parrot.jpg"
                className="left-[6%] top-[9%] sm:left-[11%]"
                delay={0}
              />
              <CornerCritter
                src="/animals/photos/tiger.jpg"
                className="right-[5%] top-[10%] sm:right-[10%]"
                delay={0.4}
                flip
              />

              <EnvelopeCard idleMotion={phase === 'closed'} />

              <div className="relative z-10 mt-6 flex flex-col items-center gap-1.5">
                <motion.div
                  className="h-2.5 w-2.5 border-t-[1.5px] border-r-[1.5px] border-[#8c643c]/60"
                  style={{ transform: 'rotate(-45deg)' }}
                  aria-hidden
                  animate={{ y: [0, -3, 0], opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                />
                <motion.p
                  id="gate-hint"
                  className="text-[11px] uppercase tracking-[0.26em] text-[#8c643c]/75"
                  style={{ fontFamily: 'var(--font-display)' }}
                  animate={{ opacity: [0.45, 1, 0.45], letterSpacing: ['0.26em', '0.3em', '0.26em'] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                >
                  Click the envelope to open
                </motion.p>
              </div>

              <h1 id="gate-title" className="sr-only">
                You&apos;re invited — Rishav Sahasrapad
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCinematic && (
            <motion.div
              key="cinematic"
              className="absolute inset-0 z-30 flex items-center justify-center px-3 sm:px-5"
              style={{ background: '#f7f3ea', pointerEvents: 'none' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: outro ? 0 : 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: outro ? CINEMATIC_OUT_MS / 1000 : CINEMATIC_IN_MS / 1000,
                ease: EASE_CSS,
              }}
              aria-hidden
            >
              <StageWash />
              <OpenCinematic beat={beat} outro={outro} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  )
}

function StageWash() {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      aria-hidden
      style={{
        background:
          'radial-gradient(ellipse 90% 60% at 50% 42%, rgba(255,252,244,0.9), transparent 72%), radial-gradient(ellipse 50% 40% at 18% 78%, rgba(167,201,154,0.22), transparent 60%), radial-gradient(ellipse 45% 35% at 86% 18%, rgba(212,163,115,0.16), transparent 55%)',
      }}
    />
  )
}

function CornerCritter({
  src,
  className,
  delay = 0,
  flip = false,
}: {
  src: string
  className: string
  delay?: number
  flip?: boolean
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute z-[5] ${className}`}
      aria-hidden
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <div
        className="relative h-11 w-11 overflow-hidden rounded-full border-[2.5px] border-[#fffaf3] shadow-[0_8px_18px_rgba(60,40,20,0.22)] sm:h-14 sm:w-14"
        style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      >
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          style={{ filter: 'saturate(0.88) contrast(0.96) brightness(1.04)' }}
          draggable={false}
        />
        <span
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), transparent 55%), linear-gradient(180deg, transparent 40%, rgba(212,163,115,0.18) 100%)',
          }}
        />
      </div>
    </motion.div>
  )
}

function PeekPortrait({
  src,
  alt,
  rot,
  size,
  index,
  idleMotion,
  lifting,
  blooming,
}: {
  src: string
  alt: string
  rot: number
  size: string
  index: number
  idleMotion: boolean
  lifting: boolean
  blooming: boolean
}) {
  return (
    <motion.div
      className={`relative -mx-1 ${size}`}
      style={{
        rotate: `${rot}deg`,
        zIndex: index === 1 || index === 2 ? 3 : 1,
      }}
      animate={
        lifting
          ? { y: -16, opacity: blooming ? 0.35 : 1 }
          : idleMotion
            ? { y: [0, -5, 0] }
            : { y: 0, opacity: 1 }
      }
      transition={
        lifting || blooming
          ? { duration: 1.1, ease: EASE_CSS }
          : {
              duration: 3.1 + index * 0.28,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.1,
            }
      }
    >
      <div
        className="relative aspect-square overflow-hidden rounded-full border-[2.5px] border-[#fffaf3]"
        style={{
          boxShadow:
            '0 6px 14px rgba(60,40,20,0.28), inset 0 0 0 1px rgba(167,201,154,0.35)',
        }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          style={{ filter: 'saturate(0.9) contrast(0.97) brightness(1.03)' }}
          draggable={false}
        />
        <span
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.32), transparent 50%), linear-gradient(165deg, transparent 45%, rgba(167,201,154,0.22) 100%)',
          }}
        />
      </div>
    </motion.div>
  )
}

function EnvelopeCard({
  idleMotion = false,
  beat = 'idle' as CineBeat,
}: {
  idleMotion?: boolean
  beat?: CineBeat
}) {
  const glowing = beat === 'glow' || beat === 'leak' || beat === 'lift' || beat === 'bloom'
  const leaking = beat === 'leak' || beat === 'lift' || beat === 'bloom'
  const lifting = beat === 'lift' || beat === 'bloom'
  const blooming = beat === 'bloom'

  const flapRotateX = blooming ? 112 : lifting ? 78 : leaking ? 10 : 0

  return (
    <motion.div
      className="relative w-full max-w-[min(92vw,420px)]"
      style={{
        perspective: 'clamp(900px, 160dvh, 1600px)',
        perspectiveOrigin: '50% 38%',
        transformStyle: 'preserve-3d',
      }}
      animate={
        blooming
          ? { scale: 1.08, y: -10, filter: 'blur(6px)', opacity: 0.85 }
          : { scale: 1, y: 0, filter: 'blur(0px)', opacity: 1 }
      }
      transition={{ duration: blooming ? 1.15 : 0.6, ease: EASE_CSS }}
    >
      <div
        className="relative z-30 mb-[-1.85rem] flex h-[4.75rem] items-end justify-center sm:mb-[-2.1rem] sm:h-[5.4rem]"
        aria-hidden
      >
        {PEEK_ANIMALS.map((animal, i) => (
          <PeekPortrait
            key={animal.src}
            src={animal.src}
            alt=""
            rot={animal.rot}
            size={animal.size}
            index={i}
            idleMotion={idleMotion}
            lifting={lifting}
            blooming={blooming}
          />
        ))}
      </div>

      {/* Envelope body — stronger contrast vs cream stage */}
      <div
        className="relative overflow-hidden rounded-[1.15rem]"
        style={{
          transformStyle: 'preserve-3d',
          background: 'linear-gradient(165deg, #fffefb 0%, #f5ebe0 48%, #eadfce 100%)',
          border: '1.5px solid rgba(180, 150, 110, 0.42)',
          boxShadow:
            '0 32px 56px -18px rgba(60,40,20,0.42), 0 14px 28px -12px rgba(60,40,20,0.28), 0 0 0 1px rgba(255,255,255,0.55) inset, 0 1px 0 rgba(255,255,255,0.7) inset',
        }}
      >
        <div
          className="relative h-[13.5rem] sm:h-[15rem]"
          style={{
            background:
              'linear-gradient(180deg, #fbf6ee 0%, #f0e4d4 55%, #e6d7c4 100%)',
          }}
        >
          {/* Side pocket folds for depth */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-[18%] opacity-70"
            aria-hidden
            style={{
              background:
                'linear-gradient(90deg, rgba(120,90,55,0.14) 0%, rgba(120,90,55,0.05) 55%, transparent 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-[18%] opacity-70"
            aria-hidden
            style={{
              background:
                'linear-gradient(270deg, rgba(120,90,55,0.14) 0%, rgba(120,90,55,0.05) 55%, transparent 100%)',
            }}
          />

          {/* Soft V-fold shadow under closed flap */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-[8] h-[7.25rem] sm:h-[8.1rem]"
            aria-hidden
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'linear-gradient(180deg, transparent 35%, rgba(90,60,30,0.12) 100%)',
              boxShadow: '0 10px 24px rgba(60,40,20,0.12)',
            }}
          />

          <motion.div
            className="pointer-events-none absolute inset-[8%_6%_16%] z-[5] rounded-sm"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: blooming ? 0.95 : lifting ? 0.7 : leaking ? 0.35 : 0 }}
            transition={{ duration: 1.1, ease: EASE_CSS }}
            style={{
              background:
                'radial-gradient(ellipse at 50% 35%, rgba(255,250,230,0.98) 0%, rgba(245,186,90,0.45) 42%, transparent 75%)',
            }}
          />

          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[7.25rem] sm:h-[8.1rem]"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: lifting ? 1 : leaking ? 0.45 : 0 }}
            transition={{ duration: 0.85, ease: EASE_CSS }}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'radial-gradient(ellipse at 50% 18%, #fff8e0 0%, #f3c56a 38%, #c8843a 70%, #8a5424 100%)',
              boxShadow: 'inset 0 8px 18px rgba(255,248,220,0.45)',
            }}
          />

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
            transition={{
              duration: blooming ? 1.15 : lifting ? 1.7 : leaking ? 0.9 : 0.4,
              ease: blooming ? 'easeOut' : EASE_LIFT,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'linear-gradient(180deg, #ffffff 0%, #f4ebe0 55%, #e8d9c6 100%)',
                boxShadow:
                  '0 12px 28px rgba(60,40,20,0.16), inset 0 -10px 18px rgba(140,100,55,0.1)',
                borderBottom: '1px solid rgba(160,130,90,0.2)',
              }}
            >
              {/* Flap crease / fold line */}
              <div
                className="absolute inset-x-[8%] top-[62%] h-px"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(120,90,55,0.22), transparent)',
                }}
              />
              <p className="absolute inset-x-0 top-[32%] text-center font-[family-name:var(--font-script)] text-[1.85rem] leading-none text-[#3d2c1e] sm:top-[34%] sm:text-[2.15rem]">
                You&apos;re invited
              </p>
            </div>
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'linear-gradient(180deg, #efe4d4 0%, #e0d0ba 50%, #cbb89e 100%)',
                boxShadow: 'inset 0 8px 20px rgba(60,40,20,0.18)',
              }}
            />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute left-1/2 top-[6.05rem] z-30 -translate-x-1/2 sm:top-[6.75rem]"
            aria-hidden
            animate={
              blooming
                ? { opacity: 0, scale: 1.55, y: -22 }
                : lifting
                  ? { opacity: 0.25, scale: 1.22, y: -10 }
                  : glowing
                    ? { opacity: 1, scale: [1, 1.12, 1], y: 0 }
                    : idleMotion
                      ? { opacity: 1, scale: [1, 1.045, 1], y: 0 }
                      : { opacity: 1, scale: 1, y: 0 }
            }
            transition={
              glowing && !lifting && !blooming
                ? { duration: 1.15, repeat: Infinity, ease: 'easeInOut' }
                : idleMotion
                  ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: lifting || blooming ? 1.2 : 0.45, ease: EASE_CSS }
            }
          >
            <div
              className="relative flex h-[3.35rem] w-[3.35rem] items-center justify-center sm:h-[3.75rem] sm:w-[3.75rem]"
              style={{
                borderRadius: '58% 42% 55% 45% / 52% 48% 55% 45%',
                background:
                  'radial-gradient(circle at 32% 28%, #c8e8d4 0%, #9dcfb0 42%, #7fb896 78%, #6aa482 100%)',
                boxShadow:
                  glowing || lifting
                    ? '0 0 28px 10px rgba(157,207,176,0.55), 0 8px 18px rgba(60,40,20,0.22)'
                    : '0 8px 18px rgba(60,40,20,0.22), inset 0 1px 0 rgba(255,255,255,0.45)',
              }}
            >
              <span
                className="absolute inset-[-3px] ring-[4px] ring-[#fffdf9]"
                style={{ borderRadius: 'inherit' }}
              />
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
            <motion.div
              className="mb-0.5"
              aria-hidden
              animate={idleMotion ? { y: [0, -4, 0] } : { y: 0 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="h-11 w-11 overflow-hidden rounded-full border-[2.5px] border-[#fffaf3] shadow-[0_6px_12px_rgba(60,40,20,0.25)] sm:h-12 sm:w-12">
                <img
                  src="/animals/photos/tiger.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ filter: 'saturate(0.9) contrast(0.97)' }}
                  draggable={false}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-[8%] -bottom-5 h-9 rounded-[100%] bg-[#3c2814]/28 blur-2xl"
        aria-hidden
      />
    </motion.div>
  )
}

function OpenCinematic({ beat, outro }: { beat: CineBeat; outro: boolean }) {
  return (
    <motion.div
      className="relative w-full max-w-[min(92vw,420px)]"
      animate={outro ? { scale: 1.1, y: -16 } : { scale: 1, y: 0 }}
      transition={{ duration: 1.2, ease: EASE_CSS }}
    >
      <EnvelopeCard beat={beat} />
    </motion.div>
  )
}
