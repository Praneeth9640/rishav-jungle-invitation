/**
 * Safari HTML/CSS envelope gate.
 * Reveal: closed overlay → short fade + snappy cinematic open
 * (~1.6s seal-glow / light-leak / flap) → fade out to inside page.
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

/** Snappy open timings (~1.6s cinematic core, not Sacred Garden ~5s) */
const OVERLAY_FADE_MS = 550
const CINEMATIC_IN_MS = 280
const CINEMATIC_DURATION_MS = 1600
const CINEMATIC_OUT_LEAD_MS = 320
const CINEMATIC_OUT_MS = 480

const EASE_CSS = [0.25, 0.1, 0.25, 1] as const
const EASE_LIFT = [0.3, 0.06, 0.24, 1] as const

const INVITE_ANIMALS_SRC = '/images/invite-animals.png'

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
      window.setTimeout(() => setBeat('leak'), 280),
      window.setTimeout(() => setBeat('lift'), 620),
      window.setTimeout(() => setBeat('bloom'), 980),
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
      transition={{ duration: blooming ? 0.5 : 0.35, ease: EASE_CSS }}
    >
      {/* Provided animal strip — peeks above the sealed envelope */}
      <motion.div
        className="relative z-30 mb-[-1.75rem] w-full px-1 sm:mb-[-2rem] sm:px-2"
        animate={
          lifting
            ? { y: -14, opacity: blooming ? 0.3 : 1 }
            : idleMotion
              ? { y: [0, -4, 0] }
              : { y: 0, opacity: 1 }
        }
        transition={
          lifting || blooming
            ? { duration: 0.45, ease: EASE_CSS }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <img
          src={INVITE_ANIMALS_SRC}
          alt=""
          className="mx-auto h-auto w-full object-contain drop-shadow-[0_12px_22px_rgba(60,40,20,0.24)]"
          draggable={false}
          aria-hidden
        />
      </motion.div>

      {/* Envelope body — paper cover with clear flap / pocket depth */}
      <div
        className="relative overflow-hidden rounded-[1.05rem]"
        style={{
          transformStyle: 'preserve-3d',
          background: 'linear-gradient(168deg, #fffaf2 0%, #e8d7c0 48%, #cfb896 100%)',
          border: '1.5px solid rgba(130, 98, 58, 0.62)',
          boxShadow:
            '0 34px 58px -16px rgba(55,35,15,0.5), 0 16px 30px -10px rgba(55,35,15,0.34), 0 0 0 1px rgba(255,255,255,0.45) inset, 0 2px 0 rgba(255,255,255,0.6) inset',
        }}
      >
        <div
          className="relative h-[13.5rem] sm:h-[15rem]"
          style={{
            background:
              'linear-gradient(180deg, #e9d8c2 0%, #d8c3a6 40%, #c4ab88 100%)',
          }}
        >
          {/* Pocket interior wash — darker “inside” of the envelope */}
          <div
            className="pointer-events-none absolute inset-[8%_6%_16%] z-[1] rounded-sm"
            aria-hidden
            style={{
              background:
                'linear-gradient(180deg, rgba(75,48,22,0.16) 0%, rgba(55,35,15,0.28) 55%, rgba(45,28,12,0.2) 100%)',
              boxShadow: 'inset 0 0 36px rgba(45,28,12,0.22)',
            }}
          />

          {/* Left side pocket fold */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-[2] w-[30%]"
            aria-hidden
            style={{
              background:
                'linear-gradient(105deg, rgba(70,45,20,0.42) 0%, rgba(85,55,28,0.22) 36%, rgba(95,68,38,0.08) 65%, transparent 100%)',
              clipPath: 'polygon(0 0, 100% 42%, 100% 100%, 0 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-[6%] left-[1px] z-[3] w-[2px]"
            aria-hidden
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(70,45,20,0.5) 18%, rgba(70,45,20,0.32) 82%, transparent 100%)',
            }}
          />

          {/* Right side pocket fold */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-[2] w-[30%]"
            aria-hidden
            style={{
              background:
                'linear-gradient(255deg, rgba(70,45,20,0.42) 0%, rgba(85,55,28,0.22) 36%, rgba(95,68,38,0.08) 65%, transparent 100%)',
              clipPath: 'polygon(0 42%, 100% 0, 100% 100%, 0 100%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-[6%] right-[1px] z-[3] w-[2px]"
            aria-hidden
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(70,45,20,0.5) 18%, rgba(70,45,20,0.32) 82%, transparent 100%)',
            }}
          />

          {/* Bottom pocket lip — classic envelope V pocket */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[42%]"
            aria-hidden
            style={{
              background:
                'linear-gradient(180deg, rgba(255,248,236,0.22) 0%, rgba(210,185,150,0.35) 40%, rgba(150,115,75,0.45) 100%)',
              clipPath: 'polygon(0 58%, 50% 0, 100% 58%, 100% 100%, 0 100%)',
              boxShadow: 'inset 0 12px 20px rgba(255,250,240,0.25)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-[4%] bottom-[36%] z-[5] h-[2px]"
            aria-hidden
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(70,45,20,0.4) 18%, rgba(70,45,20,0.48) 50%, rgba(70,45,20,0.4) 82%, transparent)',
              boxShadow: '0 1px 0 rgba(255,250,240,0.35)',
            }}
          />

          {/* Deep V-fold shadow under closed flap — reads as envelope cover */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-[8] h-[7.25rem] sm:h-[8.1rem]"
            aria-hidden
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'linear-gradient(180deg, rgba(55,32,12,0.12) 0%, rgba(55,32,12,0.32) 48%, rgba(40,22,8,0.52) 100%)',
              boxShadow: '0 16px 30px rgba(40,22,8,0.35)',
            }}
          />
          {/* Flap edge rim shadow (left / right creases) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-[9] h-[7.25rem] sm:h-[8.1rem]"
            aria-hidden
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'linear-gradient(125deg, rgba(45,25,10,0.34) 0%, transparent 26%, transparent 74%, rgba(45,25,10,0.34) 100%)',
            }}
          />

          <motion.div
            className="pointer-events-none absolute inset-[8%_6%_16%] z-[5] rounded-sm"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: blooming ? 0.95 : lifting ? 0.7 : leaking ? 0.35 : 0 }}
            transition={{ duration: 0.4, ease: EASE_CSS }}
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
            transition={{ duration: 0.35, ease: EASE_CSS }}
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
              duration: blooming ? 0.5 : lifting ? 0.65 : leaking ? 0.35 : 0.25,
              ease: blooming ? 'easeOut' : EASE_LIFT,
            }}
          >
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'linear-gradient(180deg, #fffefb 0%, #f8eee3 38%, #ead7c0 78%, #dcc4a6 100%)',
                boxShadow:
                  '0 18px 34px rgba(40,22,8,0.34), inset 0 -16px 24px rgba(100,70,35,0.22), inset 0 2px 0 rgba(255,255,255,0.78)',
                borderBottom: '2px solid rgba(120,85,50,0.45)',
              }}
            >
              {/* Stronger flap fold creases */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(90,60,30,0.28) 0%, transparent 20%, transparent 80%, rgba(90,60,30,0.28) 100%)',
                }}
              />
              <div
                className="absolute inset-x-[5%] top-[56%] h-[2.5px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(85,55,25,0.45), rgba(85,55,25,0.55), rgba(85,55,25,0.45), transparent)',
                  boxShadow: '0 1px 0 rgba(255,255,255,0.4)',
                }}
              />
              {/* Tip fold highlight */}
              <div
                className="absolute left-1/2 top-[70%] h-9 w-9 -translate-x-1/2 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, transparent 70%)',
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
                background: 'linear-gradient(180deg, #dcc9ae 0%, #c5ae8e 48%, #a89270 100%)',
                boxShadow: 'inset 0 12px 26px rgba(40,22,8,0.35)',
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
                ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
                : idleMotion
                  ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: lifting || blooming ? 0.45 : 0.3, ease: EASE_CSS }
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

          <div className="absolute inset-x-0 bottom-3 z-[15] flex items-end justify-start px-4 sm:bottom-4 sm:px-5">
            <div className="flex flex-col items-center" aria-hidden>
              <div
                className="rounded-[0.35rem] border border-[#c9853a]/40 bg-[#f0a84b] px-2 py-0.5 text-[0.62rem] font-bold tracking-[0.12em] text-[#3d2a12] shadow-sm sm:text-[0.7rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                SAFARI →
              </div>
              <div className="mt-0.5 h-5 w-[3px] rounded-full bg-[#8b5a2b]/70 sm:h-6" />
            </div>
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
      transition={{ duration: 0.45, ease: EASE_CSS }}
    >
      <EnvelopeCard beat={beat} />
    </motion.div>
  )
}
