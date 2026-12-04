/**
 * Inside invitation hero — Pinterest-inspired watercolor jungle / Wild One card.
 * Leafy framed cream invite with the transparent animal group artwork.
 */
import { motion, useReducedMotion } from 'framer-motion'
import { EVENT } from '@/data/event'

type JungleHeroProps = {
  onScrollToDetails: () => void
}

const INVITE_ANIMALS_SRC = '/images/invite-animals.png'
const INVITE_ANIMALS_ALT =
  'Jungle friends: rabbit, giraffe, squirrel, tiger, husky, penguin, bear, and turtle'

/** Soft watercolor-style tropical leaves for card framing */
function LeafCluster({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 160 140"
      className={className}
      aria-hidden
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Monstera-ish */}
      <path
        d="M78 18c-6 22-28 34-48 38 14 8 28 28 30 48 18-16 40-18 58-8-4-22 4-44 22-58-22 2-44-4-62-20z"
        fill="#5f8f5a"
        opacity="0.88"
      />
      <path
        d="M72 28c-2 10-12 18-22 22 8 4 14 14 16 24 8-8 18-10 28-6-2-10 0-22 10-30-14 2-26-2-32-10z"
        fill="#7bab6e"
        opacity="0.75"
      />
      {/* Palm frond */}
      <path
        d="M118 22c-18 10-34 28-40 48 16-6 34-8 52-2-8-16-10-32-12-46z"
        fill="#4a7a48"
        opacity="0.82"
      />
      <path
        d="M108 36c-12 8-22 20-26 34 12-4 24-4 36 0-6-12-8-24-10-34z"
        fill="#6d9a62"
        opacity="0.7"
      />
      {/* Fern tip */}
      <path
        d="M42 72c8 14 10 30 6 46 14-10 20-26 18-42-8 2-16-2-24-4z"
        fill="#3f6b3e"
        opacity="0.78"
      />
      <ellipse cx="96" cy="96" rx="10" ry="16" fill="#8fbf7a" opacity="0.55" transform="rotate(-28 96 96)" />
    </svg>
  )
}

export function JungleHero({ onScrollToDetails }: JungleHeroProps) {
  const reduced = !!useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-12">
      {/* Soft jungle wash behind the card */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[#efe6d4]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_12%,rgba(143,191,122,0.38),transparent_52%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_88%,rgba(196,154,108,0.22),transparent_42%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_72%,rgba(95,143,90,0.2),transparent_40%)]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg viewBox=%270 0 200 200%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.85%27 numOctaves=%274%27 stitchTiles=%27stitch%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.08%27/%3E%3C/svg%3E")',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-col items-center sm:max-w-[480px]">
        <motion.div
          className="relative w-full"
          initial={reduced ? false : { opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer leaf frame peeks */}
          <LeafCluster className="pointer-events-none absolute -left-6 -top-8 z-30 h-[7.5rem] w-[8.5rem] sm:-left-8 sm:-top-10 sm:h-[8.5rem] sm:w-[9.5rem]" />
          <LeafCluster
            flip
            className="pointer-events-none absolute -right-6 -top-8 z-30 h-[7.5rem] w-[8.5rem] sm:-right-8 sm:-top-10 sm:h-[8.5rem] sm:w-[9.5rem]"
          />
          <LeafCluster className="pointer-events-none absolute -bottom-10 -left-5 z-30 h-[6.5rem] w-[7.5rem] rotate-180 opacity-90 sm:-bottom-12 sm:-left-7" />
          <LeafCluster
            flip
            className="pointer-events-none absolute -bottom-10 -right-5 z-30 h-[6.5rem] w-[7.5rem] rotate-180 opacity-90 sm:-bottom-12 sm:-right-7"
          />

          <div
            className="relative overflow-hidden rounded-[1.4rem]"
            style={{
              background:
                'linear-gradient(168deg, #fffef9 0%, #faf3e6 42%, #f3e8d6 100%)',
              border: '1.5px solid rgba(140, 118, 82, 0.32)',
              boxShadow:
                '0 28px 56px -18px rgba(60,40,20,0.32), 0 10px 22px -10px rgba(60,40,20,0.18), inset 0 1px 0 rgba(255,255,255,0.85)',
            }}
          >
            {/* Soft gold-inner frame like Pinterest safari cards */}
            <div
              className="pointer-events-none absolute inset-[10px] rounded-[1.05rem] border border-[rgba(196,164,90,0.45)] sm:inset-[12px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-[14px] rounded-[0.9rem] border border-dashed border-[rgba(95,143,90,0.28)] sm:inset-[16px]"
              aria-hidden
            />

            {/* Corner leaf wash inside card */}
            <div
              className="pointer-events-none absolute -left-8 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(95,143,90,0.22),transparent_68%)]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(95,143,90,0.2),transparent_68%)]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-6 left-1/2 h-28 w-[90%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse,rgba(143,191,122,0.2),transparent_70%)]"
              aria-hidden
            />

            <div className="relative z-10 flex flex-col items-center px-6 pb-14 pt-11 text-center sm:px-9 sm:pb-16 sm:pt-12">
              <p className="font-[family-name:var(--font-script)] text-[1.95rem] leading-none text-[#3f6b3e] sm:text-[2.25rem]">
                You&apos;re Invited!
              </p>

              <div
                className="mt-4 flex items-center gap-2"
                aria-hidden
              >
                <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#5f8f5a]/70" />
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#c4a45a]" />
                <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#5f8f5a]/70" />
              </div>

              <motion.div
                className="relative mt-5 w-full px-1"
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.55 }}
              >
                <img
                  src={INVITE_ANIMALS_SRC}
                  alt={INVITE_ANIMALS_ALT}
                  className="mx-auto h-auto w-full max-w-[380px] object-contain drop-shadow-[0_12px_20px_rgba(60,40,20,0.16)]"
                  draggable={false}
                />
              </motion.div>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#5f8f5a] sm:text-xs sm:tracking-[0.26em]">
                <span className="mr-1.5 inline-block text-[0.85em] opacity-80" aria-hidden>
                  ✦
                </span>
                {EVENT.inviteRoar}
                <span className="ml-1.5 inline-block text-[0.85em] opacity-80" aria-hidden>
                  ✦
                </span>
              </p>

              <p className="mt-3 max-w-[20rem] font-[family-name:var(--font-script)] text-[1.35rem] leading-snug text-[#8c643c] sm:text-[1.5rem]">
                {EVENT.inviteOne}
              </p>

              <p className="mt-3 max-w-[19rem] text-sm leading-relaxed text-[#6b5848] sm:max-w-[21rem] sm:text-[0.95rem]">
                {EVENT.inviteLead}
              </p>

              <h1 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.05rem,9.2vw,2.95rem)] font-semibold leading-[1.05] tracking-tight text-[#2c2118]">
                {EVENT.name}
              </h1>

              <button
                type="button"
                onClick={onScrollToDetails}
                className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#3f6b3e] px-7 text-sm font-semibold text-[#fffaf3] shadow-[0_10px_26px_rgba(63,107,62,0.32)] transition hover:bg-[#355a34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c2118]"
              >
                See the details
                <span className="inline-block animate-bounce text-base leading-none" aria-hidden>
                  ↓
                </span>
              </button>
            </div>

          </div>

          <div
            className="pointer-events-none absolute inset-x-10 -bottom-5 h-8 rounded-[100%] bg-[#3c2814]/18 blur-xl"
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  )
}
