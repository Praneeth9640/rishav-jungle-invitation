/**
 * Closed invitation card — cream Wild One envelope with animal strip artwork.
 * Tap opens: flap lift → card unfold → handoff to the inside page.
 */
import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { EVENT } from '@/data/event'

type SoundGateProps = {
  onOpen: () => void
}

export function SoundGate({ onOpen }: SoundGateProps) {
  const reduced = !!useReducedMotion()
  const [opening, setOpening] = useState(false)

  const handleOpen = useCallback(() => {
    if (opening) return
    setOpening(true)
    const delay = reduced ? 120 : 1100
    window.setTimeout(() => onOpen(), delay)
  }, [onOpen, opening, reduced])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-4 sm:px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        filter: 'blur(12px)',
        scale: 1.06,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <div className="absolute inset-0 bg-[#f6f0e4]" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(167,201,154,0.42),transparent_55%),radial-gradient(ellipse_at_80%_88%,rgba(212,163,115,0.22),transparent_45%)]"
        aria-hidden
      />

      <motion.img
        src="/images/openmoji/butterfly.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[8%] top-[12%] w-9 sm:left-[12%] sm:w-12"
        animate={opening || reduced ? undefined : { y: [0, -10, 0], rotate: [-8, 8, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/images/openmoji/parrot.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[7%] top-[13%] w-10 sm:right-[11%] sm:w-14"
        animate={opening || reduced ? undefined : { y: [0, -8, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 w-full max-w-[360px] sm:max-w-[400px]" style={{ perspective: 1400 }}>
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={opening}
          initial={{ opacity: 0, y: 28 }}
          animate={
            opening
              ? {
                  opacity: 0,
                  scale: 1.12,
                  y: -18,
                  rotateX: -6,
                  filter: 'blur(6px)',
                }
              : { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)' }
          }
          transition={
            opening
              ? { duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.35 }
              : { duration: 0.7, delay: 0.12 }
          }
          whileHover={opening ? undefined : { scale: 1.015, y: -2 }}
          whileTap={opening ? undefined : { scale: 0.985 }}
          className="group relative w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d6b4f] disabled:cursor-default"
          aria-describedby="gate-hint"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative overflow-hidden rounded-[1.35rem] border border-[#e8dfd0] bg-[#fffaf3] shadow-[0_30px_70px_-28px_rgba(60,40,20,0.42)]">
            {/* Envelope flap */}
            <motion.div
              className="relative z-20 origin-top overflow-hidden"
              aria-hidden
              animate={
                opening && !reduced
                  ? { rotateX: -158, opacity: 0.55 }
                  : { rotateX: 0, opacity: 1 }
              }
              transition={{ duration: 0.85, ease: [0.33, 1, 0.4, 1] }}
              style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
            >
              <div className="relative h-[5.75rem] bg-gradient-to-b from-[#f7f1e7] to-[#ebe1d2] sm:h-[6.5rem]">
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                    background: 'linear-gradient(180deg, #fffaf3 0%, #f0e6d4 100%)',
                    borderBottom: '1px solid #e0d4c2',
                  }}
                />
                <p className="absolute inset-x-0 top-[30%] text-center font-[family-name:var(--font-script)] text-[1.7rem] text-[#3d2c1e] sm:text-[1.95rem]">
                  You&apos;re Invited!
                </p>
              </div>
            </motion.div>

            {/* Animal strip — front of the card */}
            <motion.div
              className="relative z-10 -mt-1 border-y border-[#efe6d8] bg-white px-2.5 py-3 sm:px-3 sm:py-3.5"
              animate={
                opening && !reduced
                  ? { y: [0, 6, -4], scale: [1, 1.02, 1.04] }
                  : { y: 0, scale: 1 }
              }
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/images/invite-animals.png"
                alt="Jungle friends: cat, lynx, kangaroo with joey, crocodile, zebra, and gorilla"
                className="mx-auto h-auto w-full max-w-full object-contain object-center"
                draggable={false}
              />
            </motion.div>

            <div className="relative flex flex-col items-center px-6 pb-8 pt-4 text-center sm:pb-9 sm:pt-5">
              <h1
                id="gate-title"
                className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,7.5vw,2.35rem)] font-semibold leading-[1.05] text-[#2c2118]"
              >
                {EVENT.name}
              </h1>
              <p className="mt-2 text-sm text-[#6b5848]">A wild little jungle celebration</p>
              <p id="gate-hint" className="mt-3 text-sm font-medium text-[#8a6a4a]">
                {opening ? 'Opening…' : 'Tap to open'}
              </p>
              <span className="mt-4 inline-flex h-11 items-center rounded-full bg-[#3d9b6a] px-6 text-sm font-semibold text-[#fffaf3] shadow-[0_8px_24px_rgba(61,155,106,0.3)] transition group-hover:bg-[#348a5c] group-disabled:opacity-90">
                Open the invitation
              </span>
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-x-10 -bottom-5 h-8 rounded-[100%] bg-[#3c2814]/16 blur-xl"
            aria-hidden
          />
        </motion.button>
      </div>
    </motion.div>
  )
}
