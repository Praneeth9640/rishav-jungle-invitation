/** Warm firefly dots — one subtle ambient layer (replaces Particles stack). */
const DOTS = [
  { x: '12%', y: '22%', delay: '0s', dur: '4.2s' },
  { x: '28%', y: '68%', delay: '1.1s', dur: '5.1s' },
  { x: '45%', y: '18%', delay: '2.4s', dur: '3.8s' },
  { x: '62%', y: '55%', delay: '0.6s', dur: '4.7s' },
  { x: '78%', y: '30%', delay: '1.8s', dur: '5.4s' },
  { x: '88%', y: '72%', delay: '3.2s', dur: '4.0s' },
  { x: '18%', y: '48%', delay: '2.0s', dur: '4.9s' },
  { x: '52%', y: '80%', delay: '0.3s', dur: '5.6s' },
  { x: '70%', y: '12%', delay: '2.8s', dur: '3.6s' },
  { x: '35%', y: '40%', delay: '1.5s', dur: '4.4s' },
] as const

export function Fireflies() {
  return (
    <div className="fireflies pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="fireflies__dot absolute h-1.5 w-1.5 rounded-full bg-[#f0c14b]"
          style={{
            left: d.x,
            top: d.y,
            animationDelay: d.delay,
            animationDuration: d.dur,
          }}
        />
      ))}
    </div>
  )
}
