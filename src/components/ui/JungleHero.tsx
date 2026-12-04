import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import BlurText from '@/components/reactbits/BlurText'
import { EVENT } from '@/data/event'

type JungleHeroProps = {
  onScrollToDetails: () => void
}

export function JungleHero({ onScrollToDetails }: JungleHeroProps) {
  const reduced = !!useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden px-5 pb-14 pt-24 text-center sm:justify-center sm:pb-20 sm:pt-16"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduced ? undefined : { y: bgY }}
        aria-hidden
      >
        <div
          className="absolute inset-[-8%] bg-cover bg-[center_30%]"
          style={{ backgroundImage: "url('/images/jungle-canopy.jpg')" }}
        />
        {/* Warm storybook grade (shifts cool mist toward honey/moss) */}
        <div className="absolute inset-0 bg-[rgba(120,70,20,0.18)] mix-blend-soft-light" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_18%,rgba(240,193,75,0.35),transparent_48%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,22,14,0.28)_50%,rgba(5,22,14,0.78)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,22,14,0.4)_0%,rgba(5,22,14,0.12)_30%,rgba(5,22,14,0.5)_58%,rgba(5,22,14,0.95)_100%)]" />
      </motion.div>

      {/* Cute openmoji accents — visible on mobile too */}
      <motion.img
        src="/images/openmoji/butterfly.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[6%] top-[14%] w-10 opacity-90 sm:left-[10%] sm:top-[18%] sm:w-14"
        animate={reduced ? undefined : { y: [0, -14, 0], x: [0, 8, 0], rotate: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/images/openmoji/parrot.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[5%] top-[12%] w-12 opacity-95 sm:right-[9%] sm:top-[16%] sm:w-16"
        animate={reduced ? undefined : { y: [0, -10, 0], rotate: [6, -4, 6] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.img
        src="/animals/photos/lion.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-[18%] left-[-8%] h-24 w-24 rounded-[48%_52%_45%_55%] object-cover opacity-90 shadow-[0_16px_40px_rgba(0,0,0,0.45)] ring-2 ring-[#f0c14b]/40 sm:bottom-[16%] sm:left-[-2%] sm:h-44 sm:w-44 lg:left-[2%] lg:h-56 lg:w-56"
        animate={reduced ? undefined : { y: [0, -12, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/animals/photos/elephant.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-[14%] right-[-10%] h-24 w-28 rounded-[40%_60%_50%_50%] object-cover opacity-90 shadow-[0_16px_40px_rgba(0,0,0,0.45)] ring-2 ring-[#f0c14b]/35 sm:bottom-[12%] sm:right-[-3%] sm:h-40 sm:w-48 lg:right-[2%] lg:h-52 lg:w-60"
        animate={reduced ? undefined : { y: [0, -9, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 8.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center"
        style={reduced ? undefined : { y: contentY }}
      >
        <p className="font-[family-name:var(--font-script)] text-3xl text-[#f0c14b] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl">
          You&apos;re invited
        </p>

        <div className="mt-2 max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]" role="heading" aria-level={1}>
          <BlurText
            text={EVENT.name}
            animateBy="words"
            direction="bottom"
            delay={90}
            stepDuration={0.42}
            effect="blur"
            trigger="load"
            className="justify-center font-[family-name:var(--font-display)] text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-[1.05] tracking-tight text-[#fff8e7]"
          />
        </div>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-[#fff8e7]/92 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-xl">
          {EVENT.tagline}
        </p>

        <button
          type="button"
          onClick={onScrollToDetails}
          className="mt-9 inline-flex h-14 items-center gap-2 rounded-full bg-[#f0c14b] px-8 text-base font-semibold text-[#0a2418] shadow-[0_10px_36px_rgba(0,0,0,0.4)] transition hover:bg-[#f5d06a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8e7]"
        >
          See the details
          <span className="inline-block animate-bounce text-lg leading-none" aria-hidden>
            ↓
          </span>
        </button>
      </motion.div>
    </section>
  )
}
