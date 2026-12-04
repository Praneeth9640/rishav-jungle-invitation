type SoundToggleProps = {
  soundOn: boolean
  onToggle: () => void
}

export function SoundToggle({ soundOn, onToggle }: SoundToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!soundOn}
      aria-label={soundOn ? 'Mute jungle ambience' : 'Unmute jungle ambience'}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#f0c14b]/25 bg-[#0a2418]/85 px-4 py-2.5 text-sm text-[#fff8e7] shadow-lg backdrop-blur-md transition hover:bg-[#143528]"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 10v4h3l5 4V6L7 10H4z" fill="currentColor" />
        {soundOn ? (
          <path
            d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <path d="M16 9l5 5M21 9l-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
      <span>{soundOn ? 'Sound on' : 'Muted'}</span>
    </button>
  )
}
