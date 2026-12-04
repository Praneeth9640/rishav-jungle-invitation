/**
 * Adapted from 21st.dev:
 * "Animated 3D Perspective Hero with Floating Glass Layers"
 * https://21st.dev/themeocean/animated-3d-perspective-hero-with-floating-glass-layers
 * Structure/behavior kept; jungle tokens + invitation content applied.
 */
import * as React from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import BlurText from '@/components/reactbits/BlurText'
import { EVENT } from '@/data/event'

const REST_TILT = 12

type JunglePerspectiveHeroProps = {
  onScrollToDetails: () => void
}

export function JunglePerspectiveHero({ onScrollToDetails }: JunglePerspectiveHeroProps) {
  const reduced = !!useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const x = useSpring(mouseX, { stiffness: 110, damping: 18, mass: 0.7 })
  const y = useSpring(mouseY, { stiffness: 110, damping: 18, mass: 0.7 })

  const rotateX = useTransform(y, [-0.5, 0.5], [REST_TILT + 6, REST_TILT - 6])
  const rotateY = useTransform(x, [-0.5, 0.5], [-9, 9])
  const leftX = useTransform(x, [-0.5, 0.5], [24, -24])
  const leftY = useTransform(y, [-0.5, 0.5], [14, -14])
  const rightX = useTransform(x, [-0.5, 0.5], [40, -40])
  const rightY = useTransform(y, [-0.5, 0.5], [22, -22])
  const cardX = useTransform(x, [-0.5, 0.5], [8, -8])
  const cardY = useTransform(y, [-0.5, 0.5], [5, -5])
  const glareX = useTransform(x, [-0.5, 0.5], [0, 100])
  const glareY = useTransform(y, [-0.5, 0.5], [0, 100])
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 60%)`

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - r.left) / r.width - 0.5)
    mouseY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  const bob = (distance: number, duration: number) =>
    reduced
      ? {}
      : {
          animate: { y: [0, -distance, 0] },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
        }

  const stageStyle = reduced ? { rotateX: 10 } : { rotateX, rotateY }

  return (
    <section
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-20 text-center"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        <motion.p
          {...rise(0)}
          className="font-[family-name:var(--font-script)] text-3xl text-[#f4d35e] sm:text-4xl"
        >
          You&apos;re invited
        </motion.p>

        <motion.div {...rise(0.08)} className="mt-2 max-w-4xl" role="heading" aria-level={1}>
          <BlurText
            text={EVENT.name}
            animateBy="words"
            direction="top"
            delay={80}
            stepDuration={0.4}
            effect="blur"
            trigger="load"
            className="justify-center font-[family-name:var(--font-display)] text-[clamp(2.4rem,7vw,4.75rem)] font-semibold leading-[1.05] tracking-tight text-[#f4fff8]"
          />
        </motion.div>

        <motion.p
          {...rise(0.18)}
          className="mt-5 max-w-xl text-base leading-relaxed text-[#d8f3dc]/90 sm:text-lg"
        >
          {EVENT.tagline}
        </motion.p>

        <motion.button
          {...rise(0.26)}
          type="button"
          onClick={onScrollToDetails}
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-[#f4fff8] backdrop-blur-md transition hover:bg-white/20"
        >
          Details
          <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-[#f4d35e]" aria-hidden />
        </motion.button>

        <motion.div
          {...rise(0.38)}
          className="relative mt-14 w-full max-w-3xl sm:mt-16"
          style={{ perspective: 1200 }}
        >
          <motion.div style={{ ...stageStyle, transformStyle: 'preserve-3d' }} className="relative">
            <div
              aria-hidden
              className="absolute inset-x-10 -bottom-8 h-16 rounded-full bg-black/40 blur-3xl"
              style={{ transform: 'translateZ(-60px)' }}
            />

            <motion.div
              style={reduced ? undefined : { x: cardX, y: cardY, z: 0 }}
              className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0d3328]/55 text-left shadow-[0_50px_100px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <video
                  className="h-full w-full object-cover"
                  src="/animals/videos/monkey.mp4"
                  poster="/animals/photos/jungle.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04140f]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#95d5b2]">Jungle crew</p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-2xl text-white sm:text-3xl">
                    Live from the canopy
                  </p>
                </div>
              </div>
              {!reduced && (
                <motion.div
                  aria-hidden
                  style={{ backgroundImage: glare }}
                  className="pointer-events-none absolute inset-0"
                />
              )}
            </motion.div>

            <motion.div
              style={reduced ? undefined : { x: leftX, y: leftY, z: 90 }}
              className="absolute -left-1 bottom-[8%] z-10 origin-bottom-left scale-[0.72] sm:-left-8 sm:scale-100 lg:-left-14"
            >
              <motion.div {...bob(9, 5.2)}>
                <FloatingPhoto
                  src="/animals/photos/lion.jpg"
                  label="Lion"
                  caption={EVENT.date}
                />
              </motion.div>
            </motion.div>

            <motion.div
              style={reduced ? undefined : { x: rightX, y: rightY, z: 140 }}
              className="absolute -right-1 top-0 z-10 origin-top-right scale-[0.72] sm:-right-6 sm:-top-6 sm:scale-100 lg:-right-12"
            >
              <motion.div {...bob(12, 6.4)}>
                <FloatingPhoto
                  src="/animals/photos/parrot.jpg"
                  label="Parrot"
                  caption={EVENT.time}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function FloatingPhoto({
  src,
  label,
  caption,
}: {
  src: string
  label: string
  caption: string
}) {
  return (
    <div className="w-40 overflow-hidden rounded-2xl border border-white/20 bg-[#0d3328]/90 shadow-2xl shadow-black/40 backdrop-blur-xl sm:w-48">
      <img src={src} alt={label} className="aspect-[4/3] w-full object-cover" />
      <div className="px-3 py-2.5">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#95d5b2]">{label}</p>
        <p className="text-sm font-semibold text-white">{caption}</p>
      </div>
    </div>
  )
}
