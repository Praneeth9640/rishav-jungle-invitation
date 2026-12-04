import { motion } from 'framer-motion'
import { EVENT } from '@/data/event'

function VineDivider() {
  return (
    <div className="mx-auto my-3 flex items-center justify-center gap-3" aria-hidden>
      <span className="h-px w-10 bg-[#f0c14b]/40 sm:w-16" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[#7dcea0]">
        <path
          d="M12 3c0 0-5 4.5-5 9a5 5 0 0010 0c0-4.5-5-9-5-9z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
      <span className="h-px w-10 bg-[#f0c14b]/40 sm:w-16" />
    </div>
  )
}

const facts = [
  { label: 'Date', value: EVENT.date },
  { label: 'Time', value: EVENT.time },
  { label: 'Place', value: EVENT.place },
]

export function EventDetails() {
  return (
    <section id="details" className="relative scroll-mt-8 px-5 py-16 sm:py-28" aria-labelledby="details-title">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-[family-name:var(--font-script)] text-2xl text-[#f0c14b] sm:text-3xl">
          Mark your calendar
        </p>
        <h2
          id="details-title"
          className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[#fff8e7] sm:text-5xl"
        >
          Celebration details
        </h2>
        <VineDivider />
        <p className="text-[#c8e6c9]/85">
          The jungle crew can&apos;t wait to see you!
        </p>

        <dl className="mt-12 space-y-10">
          {facts.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
            >
              <dt className="text-xs uppercase tracking-[0.28em] text-[#7dcea0]">{item.label}</dt>
              <dd className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#fff8e7] sm:text-4xl">
                {item.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>

      <div
        id="venue"
        className="mx-auto mt-20 max-w-2xl scroll-mt-8 text-center sm:mt-28"
        aria-labelledby="venue-title"
      >
        <p className="font-[family-name:var(--font-script)] text-2xl text-[#f0c14b] sm:text-3xl">
          Find us
        </p>
        <h2
          id="venue-title"
          className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[#fff8e7] sm:text-5xl"
        >
          Vididillu function hall
        </h2>
        <VineDivider />
        <p className="text-[#c8e6c9]/85">Rajahmundry</p>
        <a
          href={EVENT.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#3d9b6a] px-7 text-sm font-semibold text-[#fff8e7] transition hover:bg-[#4caf77] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#f0c14b]"
        >
          Get directions
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M7 17L17 7M17 7H9M17 7v8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      <div
        id="hosts"
        className="mx-auto mt-20 max-w-2xl scroll-mt-8 text-center sm:mt-28"
        aria-labelledby="hosts-title"
      >
        <p className="font-[family-name:var(--font-script)] text-2xl text-[#f0c14b] sm:text-3xl">
          With love
        </p>
        <h2
          id="hosts-title"
          className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[#fff8e7] sm:text-5xl"
        >
          Invited by
        </h2>
        <VineDivider />
        <p className="font-[family-name:var(--font-script)] text-4xl leading-snug text-[#f0c14b] sm:text-5xl">
          {EVENT.hosts}
        </p>
      </div>
    </section>
  )
}
