/**
 * Closed-envelope gate matching the Wild One reel model:
 * cream stage, sealed white envelope, mint wax seal, peek of animals.
 */
import { motion } from 'framer-motion'
import { EVENT } from '@/data/event'

type SoundGateProps = {
  onOpen: () => void
}

export function SoundGate({ onOpen }: SoundGateProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gate-title"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.02 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[#f6f0e4]" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(167,201,154,0.4),transparent_55%),radial-gradient(ellipse_at_80%_85%,rgba(212,163,115,0.2),transparent_45%)]"
        aria-hidden
      />

      <motion.img
        src="/images/openmoji/butterfly.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[10%] top-[14%] w-10 sm:w-12"
        animate={{ y: [0, -10, 0], rotate: [-8, 8, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/images/openmoji/parrot.svg"
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[9%] top-[15%] w-11 sm:w-14"
        animate={{ y: [0, -8, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 w-full max-w-[360px] sm:max-w-[400px]">
        {/* Peeking animals above sealed envelope */}
        <div className="relative z-20 mb-[-2.4rem] flex h-24 items-end justify-center sm:mb-[-2.75rem] sm:h-28" aria-hidden>
          {[
            { src: '/images/openmoji/elephant.svg', rot: -8 },
            { src: '/images/openmoji/lion.svg', rot: -3 },
            { src: '/images/openmoji/giraffe.svg', rot: 3 },
            { src: '/images/openmoji/zebra.svg', rot: 8 },
          ].map((animal, i) => (
            <motion.img
              key={animal.src}
              src={animal.src}
              alt=""
              className="-mx-1 w-[4rem] drop-shadow-md sm:-mx-1.5 sm:w-[4.5rem]"
              style={{ rotate: `${animal.rot}deg`, zIndex: i === 1 || i === 2 ? 2 : 1 }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }}
            />
          ))}
        </div>

        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="group relative w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d6b4f]"
          aria-describedby="gate-hint"
        >
          {/* Sealed envelope */}
          <div className="relative overflow-hidden rounded-[1.25rem] border border-[#e8dfd0] bg-[#fffaf3] shadow-[0_30px_70px_-28px_rgba(60,40,20,0.4)]">
            {/* Flap triangle */}
            <div
              className="relative h-[7.5rem] bg-gradient-to-b from-[#f7f1e7] to-[#ebe1d2] sm:h-[8.5rem]"
              aria-hidden
            >
              <div
                className="absolute inset-0"
                style={{
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  background: 'linear-gradient(180deg, #fffaf3 0%, #f0e6d4 100%)',
                  borderBottom: '1px solid #e0d4c2',
                }}
              />
              <p className="absolute inset-x-0 top-[28%] text-center font-[family-name:var(--font-script)] text-[1.75rem] text-[#3d2c1e] sm:text-[2rem]">
                You&apos;re Invited!
              </p>
            </div>

            <div className="relative flex flex-col items-center px-6 pb-9 pt-5 text-center">
              <h1
                id="gate-title"
                className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,8vw,2.5rem)] font-semibold leading-[1.05] text-[#2c2118]"
              >
                {EVENT.name}
              </h1>
              <p id="gate-hint" className="mt-3 text-sm text-[#6b5848]">
                Tap the seal to open
              </p>
              <span className="mt-5 inline-flex h-11 items-center rounded-full bg-[#3d9b6a] px-6 text-sm font-semibold text-[#fffaf3] shadow-[0_8px_24px_rgba(61,155,106,0.3)] transition group-hover:bg-[#348a5c]">
                Open the invitation
              </span>
            </div>
          </div>

          {/* Mint wax seal CTA */}
          <motion.span
            className="absolute left-1/2 top-[6.6rem] z-30 flex h-[4.5rem] w-[4.5rem] -translate-x-1/2 items-center justify-center rounded-full bg-[#9dcfb0] shadow-[0_12px_28px_rgba(60,40,20,0.28)] ring-[5px] ring-[#fffaf3] sm:top-[7.4rem] sm:h-[5rem] sm:w-[5rem]"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          >
            <span className="font-[family-name:var(--font-script)] text-[1.7rem] leading-none text-[#2f5a40] sm:text-3xl">
              R
            </span>
          </motion.span>
        </motion.button>
      </div>
    </motion.div>
  )
}
