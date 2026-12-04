/** Soft drifting leaves — atmosphere, not a particle demo. */
const LEAVES = [
  { left: '8%', delay: '0s', duration: '18s', size: 18, rotate: 20 },
  { left: '22%', delay: '3s', duration: '22s', size: 14, rotate: -30 },
  { left: '41%', delay: '7s', duration: '16s', size: 22, rotate: 10 },
  { left: '58%', delay: '1.5s', duration: '20s', size: 16, rotate: -15 },
  { left: '73%', delay: '5s', duration: '24s', size: 20, rotate: 35 },
  { left: '88%', delay: '9s', duration: '19s', size: 13, rotate: -25 },
  { left: '15%', delay: '11s', duration: '21s', size: 15, rotate: 5 },
  { left: '65%', delay: '4s', duration: '17s', size: 17, rotate: -40 },
] as const

function LeafSvg({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M12 2C12 2 4 8 4 14c0 4.4 3.6 8 8 8s8-3.6 8-8C20 8 12 2 12 2z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M12 6v14"
        stroke="rgba(10,40,28,0.35)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function LeafDrift() {
  return (
    <div className="leaf-drift pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden>
      {LEAVES.map((leaf, i) => (
        <span
          key={i}
          className="leaf-drift__item absolute top-[-10%] text-[#3d9b6a]"
          style={{
            left: leaf.left,
            width: leaf.size,
            height: leaf.size,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
            ['--leaf-rotate' as string]: `${leaf.rotate}deg`,
          }}
        >
          <LeafSvg size={leaf.size} />
        </span>
      ))}
    </div>
  )
}
