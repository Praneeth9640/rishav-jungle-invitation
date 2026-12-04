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
      // Sacred Garden video beats approximated in HTML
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
        {/* Closed overlay — Sacred Garden #weiOverlay */}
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

              <motion.img
                src="/images/openmoji/butterfly.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute left-[7%] top-[10%] w-8 opacity-80 sm:left-[12%] sm:w-11"
                animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.img
                src="/images/openmoji/parrot.svg"
                alt=""
                aria-hidden
                className="pointer-events-none absolute right-[6%] top-[11%] w-9 opacity-85 sm:right-[11%] sm:w-12"
                animate={{ y: [0, -8, 0], rotate: [5, -5, 5] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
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

        {/* Opening cinematic — Sacred Garden #weiVideoWrap */}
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
                    duration: 3.1 + i * 0.28,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.1,
                  }
            }
          />
        ))}
      </div>

      <div
        className="relative overflow-hidden rounded-[1.15rem] border border-[#ebe3d6] bg-[#fffdf9] shadow-[0_28px_64px_-26px_rgba(60,40,20,0.4)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative h-[13.5rem] bg-gradient-to-b from-[#faf6ef] to-[#f3ebe0] sm:h-[15rem]">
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
                background: 'linear-gradient(180deg, #ffffff 0%, #f7f1e8 72%, #efe6d8 100%)',
                boxShadow: '0 10px 22px rgba(60,40,20,0.08)',
              }}
            >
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
                background: 'linear-gradient(180deg, #f3ebe0 0%, #e8dccb 50%, #d9c9b4 100%)',
              }}
            />
          </motion.div>

          {/* Mint wax seal — no letter */}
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
            <motion.img
              src="/images/openmoji/tiger.svg"
              alt=""
              aria-hidden
              className="mb-0.5 w-11 drop-shadow-sm sm:w-12"
              animate={idleMotion ? { y: [0, -4, 0] } : { y: 0 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-[12%] -bottom-4 h-7 rounded-[100%] bg-[#3c2814]/16 blur-xl"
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
