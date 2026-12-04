/**
 * Inside invitation hero — cream Wild One stage with open envelope
 * and soft safari photo peeks (watercolor-inspired, not emoji stickers).
 */
import { motion, useReducedMotion } from 'framer-motion'
import { EVENT } from '@/data/event'

type JungleHeroProps = {
  onScrollToDetails: () => void
}

const HERO_PEEKS = [
  { src: '/animals/photos/lion.jpg', label: 'Lion' },
  { src: '/animals/photos/elephant.jpg', label: 'Elephant' },
  { src: '/animals/photos/giraffe.jpg', label: 'Giraffe' },
  { src: '/animals/photos/monkey.jpg', label: 'Monkey' },
  { src: '/animals/photos/zebra.jpg', label: 'Zebra' },
  { src: '/animals/photos/parrot.jpg', label: 'Parrot' },
] as const

export function JungleHero({ onScrollToDetails }: JungleHeroProps) {
  const reduced = !!useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-14">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[#f6f0e4]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(167,201,154,0.35),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_90%,rgba(212,163,115,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_70%,rgba(125,206,160,0.16),transparent_40%)]" />
      </div>

      <CornerPeek
        src="/animals/photos/parrot.jpg"
        className="left-[7%] top-[9%] sm:left-[13%] sm:top-[11%]"
        reduced={reduced}
      />
      <CornerPeek
        src="/animals/photos/tiger.jpg"
        className="right-[6%] top-[8%] sm:right-[12%] sm:top-[10%]"
        reduced={reduced}
        delay={0.35}
        flip
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[420px] flex-col items-center sm:max-w-[460px]">
        <motion.div
          className="relative w-full"
          style={{ perspective: 1200 }}
          initial={reduced ? false : { opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
            <div
              className="relative overflow-hidden rounded-b-[1.35rem] rounded-t-[0.35rem]"
              style={{
                background: 'linear-gradient(165deg, #fffefb 0%, #faf4eb 50%, #f3ebe0 100%)',
                border: '1.5px solid rgba(180, 150, 110, 0.38)',
                boxShadow:
                  '0 28px 60px -20px rgba(60,40,20,0.38), 0 10px 24px -12px rgba(60,40,20,0.22), inset 0 1px 0 rgba(255,255,255,0.75)',
              }}
            >
              <div
                className="pointer-events-none absolute -top-[1px] left-0 right-0 z-0 origin-top"
                style={{
                  height: '38%',
                  clipPath: 'polygon(0 0, 50% 78%, 100% 0)',
                  background: 'linear-gradient(180deg, #f3ebe0 0%, #ebe1d2 100%)',
                  transform: 'rotateX(180deg) translateZ(-1px)',
                  opacity: 0.55,
                  boxShadow: '0 8px 18px rgba(60,40,20,0.12)',
                }}
                aria-hidden
              />

              <div className="relative z-10 flex flex-col items-center px-5 pb-8 pt-10 text-center sm:px-8 sm:pb-10 sm:pt-12">
                <p className="font-[family-name:var(--font-script)] text-[1.85rem] leading-none text-[#3d2c1e] sm:text-[2.15rem]">
                  You&apos;re Invited!
                </p>

                <div
                  className="mt-4 h-px w-16 bg-gradient-to-r from-transparent via-[#a7c99a] to-transparent"
                  aria-hidden
                />

                {/* Soft safari peeks — watercolor-inspired circles */}
                <motion.div
                  className="relative mt-5 w-full overflow-hidden rounded-xl px-2 py-3 sm:px-3 sm:py-3.5"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(245,236,220,0.9) 100%)',
                    boxShadow: 'inset 0 0 0 1px rgba(200,180,150,0.45)',
                  }}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-6 opacity-50"
                    aria-hidden
                    style={{
                      background:
                        'radial-gradient(ellipse at 20% 0%, rgba(125,160,100,0.35), transparent 55%), radial-gradient(ellipse at 80% 0%, rgba(125,160,100,0.28), transparent 50%)',
                    }}
                  />
                  <div className="relative flex items-center justify-center gap-1.5 sm:gap-2">
                    {HERO_PEEKS.map((animal) => (
                      <div
                        key={animal.src}
                        className="h-11 w-11 overflow-hidden rounded-full border-[2px] border-[#fffaf3] shadow-[0_4px_10px_rgba(60,40,20,0.2)] sm:h-[3.35rem] sm:w-[3.35rem]"
                        style={{
                          boxShadow:
                            '0 4px 10px rgba(60,40,20,0.2), inset 0 0 0 1px rgba(167,201,154,0.3)',
                        }}
                      >
                        <img
                          src={animal.src}
                          alt={animal.label}
                          className="h-full w-full object-cover"
                          style={{ filter: 'saturate(0.9) contrast(0.97) brightness(1.03)' }}
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>

                <h1 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2rem,9vw,2.85rem)] font-semibold leading-[1.05] tracking-tight text-[#2c2118]">
                  {EVENT.name}
                </h1>

                <p className="mt-3 max-w-[19rem] text-sm leading-relaxed text-[#6b5848] sm:text-base">
                  A wild little jungle celebration for our little explorer
                </p>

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
              </div>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#efe6d8]/90 to-transparent"
                aria-hidden
              />
            </div>

            <div
              className="pointer-events-none absolute inset-x-8 -bottom-5 h-8 rounded-[100%] bg-[#3c2814]/22 blur-xl"
              aria-hidden
            />
          </div>
        </motion.div>

        <motion.div
          className="mt-10 flex items-center gap-2 rounded-lg border border-[#d4c4a8] bg-[#f0e6d4] px-3 py-1.5 shadow-sm"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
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

function CornerPeek({
  src,
  className,
  reduced,
  delay = 0,
  flip = false,
}: {
  src: string
  className: string
  reduced: boolean
  delay?: number
  flip?: boolean
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute ${className}`}
      aria-hidden
      animate={reduced ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <div
        className="h-10 w-10 overflow-hidden rounded-full border-[2.5px] border-[#fffaf3] shadow-[0_8px_16px_rgba(60,40,20,0.2)] sm:h-12 sm:w-12"
        style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      >
        <img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          style={{ filter: 'saturate(0.88) contrast(0.96) brightness(1.04)' }}
          draggable={false}
        />
      </div>
    </motion.div>
  )
}
