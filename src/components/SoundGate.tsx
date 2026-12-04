import { motion } from 'framer-motion'
import { EVENT } from '@/data/event'

type SoundGateProps = {
  onOpen: () => void
}

export function SoundGate({ onOpen }: SoundGateProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center overflow-hidden sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="absolute inset-0 bg-cover bg-[center_30%]"
        style={{ backgroundImage: "url('/images/jungle-canopy.jpg')" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-[rgba(120,70,20,0.2)] mix-blend-soft-light" aria-hidden />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 68% 16%, rgba(240,193,75,0.32), transparent 46%), linear-gradient(180deg, rgba(5,22,14,0.38) 0%, rgba(5,22,14,0.15) 34%, rgba(5,22,14,0.7) 68%, rgba(5,22,14,0.96) 100%)',
        }}
        aria-hidden
      />

      <motion.img
        src="/images/openmoji/monkey.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[4%] top-[12%] w-14 sm:hidden"
        animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/images/openmoji/lion.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[5%] top-[11%] w-14 sm:hidden"
        animate={{ y: [0, -8, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.img
        src="/animals/photos/monkey.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-2 top-[16%] hidden h-40 w-32 rounded-[40%_60%_55%_45%] object-cover shadow-2xl ring-2 ring-[#f0c14b]/40 sm:block sm:h-48 sm:w-36"
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1, y: [0, -8, 0] }}
        transition={{
          x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.9 },
          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
      <motion.img
        src="/animals/photos/parrot.jpg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-2 top-[20%] hidden h-36 w-36 rounded-full object-cover shadow-2xl ring-2 ring-[#f0c14b]/40 sm:block sm:h-44 sm:w-44"
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 1, y: [0, -10, 0] }}
        transition={{
          x: { duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.9, delay: 0.1 },
          y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 pb-16 pt-24 text-center sm:pb-10 sm:pt-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-[family-name:var(--font-script)] text-3xl text-[#f0c14b] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-4xl"
        >
          You&apos;re invited
        </motion.p>

        <motion.h1
          id="gate-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          className="mt-3 font-[family-name:var(--font-display)] text-[clamp(2.6rem,9vw,5.25rem)] font-semibold leading-[1.02] tracking-tight text-[#fff8e7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)]"
        >
          {EVENT.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-5 max-w-md text-base leading-relaxed text-[#fff8e7]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-lg"
        >
          A jungle party adventure awaits — open the story.
        </motion.p>

        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.98 }}
          className="mt-9 inline-flex h-14 items-center justify-center rounded-full bg-[#f0c14b] px-9 text-base font-semibold text-[#0a2418] shadow-[0_12px_40px_rgba(0,0,0,0.4)] transition hover:bg-[#f5d06a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8e7]"
        >
          Open the invitation
        </motion.button>
      </div>
    </motion.div>
  )
}
