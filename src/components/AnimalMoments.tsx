import { motion } from 'framer-motion'

const MOMENTS = [
  {
    id: 'lion',
    kind: 'photo' as const,
    src: '/animals/photos/lion.jpg',
    title: 'Roar into the day',
    line: 'The lion is keeping watch for the birthday star.',
  },
  {
    id: 'monkey',
    kind: 'video' as const,
    src: '/animals/videos/monkey.mp4',
    poster: '/animals/photos/monkey.jpg',
    title: 'Swing by the vines',
    line: 'Monkeys are practicing party tricks in the canopy.',
  },
  {
    id: 'parrot',
    kind: 'video' as const,
    src: '/animals/videos/parrot.mp4',
    poster: '/animals/photos/parrot.jpg',
    title: 'Sing along',
    line: 'Bright feathers and louder laughs — the jungle chorus is ready.',
  },
] as const

export function AnimalMoments() {
  return (
    <section className="relative px-5 py-16 sm:py-24" aria-labelledby="moments-title">
      <div className="mx-auto max-w-5xl">
        <p className="text-center font-[family-name:var(--font-script)] text-2xl text-[#f0c14b] sm:text-3xl">
          Along the path
        </p>
        <h2
          id="moments-title"
          className="mt-2 text-center font-[family-name:var(--font-display)] text-3xl text-[#fff8e7] sm:text-5xl"
        >
          Friends of the jungle
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-[#c8e6c9]/85">
          Peek through the leaves — party friends are waiting.
        </p>

        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-20">
          {MOMENTS.map((m, i) => {
            const flip = i % 2 === 1
            return (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col items-center gap-6 sm:gap-10 ${
                  flip ? 'sm:flex-row-reverse' : 'sm:flex-row'
                }`}
              >
                <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-[#f0c14b]/15">
                  {m.kind === 'video' ? (
                    <video
                      className="aspect-[4/3] w-full object-cover"
                      src={m.src}
                      poster={m.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : (
                    <img
                      src={m.src}
                      alt={m.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a2418]/50 to-transparent" />
                </div>

                <div className={`w-full max-w-sm text-center sm:text-left ${flip ? 'sm:text-right' : ''}`}>
                  <p className="text-xs uppercase tracking-[0.28em] text-[#7dcea0]">
                    Chapter {i + 1}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#fff8e7] sm:text-3xl">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#c8e6c9]/90">{m.line}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
