/**
 * Hero modeled on xtine.digitals Wild One reel (DeqwBixBo1W):
 * soft cream stage, open white envelope, mint wax seal,
 * watercolor-style animals peeking from the flap, name on the letter.
 */
import { motion, useReducedMotion } from 'framer-motion'
import { EVENT } from '@/data/event'

type JungleHeroProps = {
  onScrollToDetails: () => void
}

const PEEKERS = [
  { src: '/images/openmoji/elephant.svg', label: 'Elephant', rot: -10, delay: 0 },
  { src: '/images/openmoji/lion.svg', label: 'Lion', rot: -4, delay: 0.05 },
  { src: '/images/openmoji/giraffe.svg', label: 'Giraffe', rot: 2, delay: 0.1 },
  { src: '/images/openmoji/zebra.svg', label: 'Zebra', rot: 5, delay: 0.15 },
  { src: '/images/openmoji/tiger.svg', label: 'Tiger', rot: 10, delay: 0.2 },
] as const

export function JungleHero({ onScrollToDetails }: JungleHeroProps) {
  const reduced = !!useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-16">
      {/* Soft Wild One stage — cream wash, not dark canopy */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[#f6f0e4]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(167,201,154,0.35),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_90%,rgba(212,163,115,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_70%,rgba(125,206,160,0.16),transparent_40%)]" />
      </div>

      {/* Soft foliage framing */}
      <motion.img
        src="/images/openmoji/butterfly.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[8%] top-[12%] w-9 opacity-80 sm:left-[14%] sm:top-[14%] sm:w-12"
        animate={reduced ? undefined : { y: [0, -12, 0], x: [0, 6, 0], rotate: [-10, 10, -10] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/images/openmoji/parrot.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[7%] top-[11%] w-10 opacity-85 sm:right-[13%] sm:top-[13%] sm:w-14"
        animate={reduced ? undefined : { y: [0, -9, 0], rotate: [6, -4, 6] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col items-center sm:max-w-[460px]">
        {/* Peeking animal row — reel pop-out */}
        <div
          className="relative z-20 mb-[-2.6rem] flex h-28 w-full items-end justify-center sm:mb-[-3.1rem] sm:h-32"
          aria-hidden
        >
          <div className="pointer-events-none absolute inset-x-8 bottom-3 -z-10 h-14 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(61,155,106,0.32),transparent_72%)] blur-md" />
          {PEEKERS.map((animal, i) => (
            <motion.img
              key={animal.label}
              src={animal.src}
              alt=""
              className="-mx-1.5 w-[4.4rem] drop-shadow-[0_8px_16px_rgba(60,40,20,0.18)] sm:-mx-2 sm:w-[5.1rem]"
              style={{ rotate: `${animal.rot}deg`, zIndex: i === 2 ? 3 : 1 }}
              initial={reduced ? false : { opacity: 0, y: 28, scale: 0.85 }}
              animate={
                reduced
                  ? { opacity: 1, y: 0 }
                  : {
                      opacity: 1,
                      y: [0, -7, 0],
                      scale: 1,
                    }
              }
              transition={{
                opacity: { duration: 0.55, delay: 0.15 + animal.delay },
                scale: { duration: 0.55, delay: 0.15 + animal.delay },
                y: reduced
                  ? undefined
                  : {
                      duration: 3.6 + i * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.6 + animal.delay,
                    },
              }}
            />
          ))}
        </div>

        {/* Open envelope + letter */}
        <motion.div
          className="relative w-full"
          style={{ perspective: 1200 }}
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
            {/* Envelope pocket */}
            <div className="relative overflow-hidden rounded-b-[1.35rem] rounded-t-[0.35rem] border border-[#e8dfd0] bg-[#fffaf3] shadow-[0_28px_60px_-24px_rgba(60,40,20,0.35)]">
              {/* Open flap (folded back) */}
              <div
                className="pointer-events-none absolute -top-[1px] left-0 right-0 z-0 origin-top"
                style={{
                  height: '42%',
                  clipPath: 'polygon(0 0, 50% 78%, 100% 0)',
                  background: 'linear-gradient(180deg, #f3ebe0 0%, #ebe1d2 100%)',
                  transform: 'rotateX(180deg) translateZ(-1px)',
                  opacity: 0.55,
                }}
                aria-hidden
              />

              {/* Inner letter face */}
              <div className="relative z-10 flex flex-col items-center px-6 pb-8 pt-14 text-center sm:px-8 sm:pb-10 sm:pt-16">
                <p className="font-[family-name:var(--font-script)] text-[1.85rem] leading-none text-[#3d2c1e] sm:text-[2.15rem]">
                  You&apos;re Invited!
                </p>

                <div
                  className="mt-5 h-px w-16 bg-gradient-to-r from-transparent via-[#a7c99a] to-transparent"
                  aria-hidden
                />

                <h1 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2rem,9vw,2.85rem)] font-semibold leading-[1.05] tracking-tight text-[#2c2118]">
                  {EVENT.name}
                </h1>

                <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-[#6b5848] sm:text-base">
                  A wild little jungle celebration
                </p>

                <p className="mt-6 font-[family-name:var(--font-display)] text-lg font-semibold text-[#3d6b4f] sm:text-xl">
                  {EVENT.date}
                  <span className="mx-2 text-[#c4b5a0]" aria-hidden>
                    ·
                  </span>
                  {EVENT.time}
                </p>
                <p className="mt-1.5 text-sm text-[#6b5848] sm:text-[0.95rem]">{EVENT.place}</p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={onScrollToDetails}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#3d9b6a] px-6 text-sm font-semibold text-[#fffaf3] shadow-[0_10px_28px_rgba(61,155,106,0.35)] transition hover:bg-[#348a5c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c2118]"
                  >
                    See the details
                    <span className="inline-block animate-bounce text-base leading-none" aria-hidden>
                      ↓
                    </span>
                  </button>
                  <a
                    href={EVENT.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center rounded-full border border-[#d4c4a8] bg-white/70 px-5 text-sm font-semibold text-[#3d2c1e] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c2118]"
                  >
                    Directions
                  </a>
                </div>

                <p className="mt-7 font-[family-name:var(--font-script)] text-xl text-[#8a6a4a]">
                  Invited by {EVENT.hosts}
                </p>
              </div>

              {/* Envelope V liner at bottom edge */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#efe6d8]/90 to-transparent"
                aria-hidden
              />
            </div>

            {/* Mint wax seal — reel signature */}
            <motion.div
              className="absolute -right-1 top-[38%] z-30 flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-full bg-[#9dcfb0] shadow-[0_10px_24px_rgba(60,40,20,0.22)] ring-4 ring-[#fffaf3] sm:-right-3 sm:h-[4.75rem] sm:w-[4.75rem]"
              initial={reduced ? false : { scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 8 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.45 }}
              aria-hidden
            >
              <span className="font-[family-name:var(--font-script)] text-2xl leading-none text-[#2f5a40] sm:text-[1.65rem]">
                R
              </span>
            </motion.div>

            {/* Soft ground shadow */}
            <div
              className="pointer-events-none absolute inset-x-8 -bottom-5 h-8 rounded-[100%] bg-[#3c2814]/18 blur-xl"
              aria-hidden
            />
          </div>
        </motion.div>

        {/* Safari sign accent like the reel stickers */}
        <motion.div
          className="mt-10 flex items-center gap-2 rounded-lg border border-[#d4c4a8] bg-[#f0e6d4] px-3 py-1.5 shadow-sm"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          aria-hidden
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6b5848]">Safari</span>
          <span className="text-[#3d9b6a]" aria-hidden>
            →
          </span>
        </motion.div>
      </div>
    </section>
  )
}
