import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimalMoments } from '@/components/AnimalMoments'
import { EventDetails } from '@/components/EventDetails'
import { Fireflies } from '@/components/Fireflies'
import { LeafDrift } from '@/components/LeafDrift'
import { JungleHero } from '@/components/ui/JungleHero'
import { SoundGate } from '@/components/SoundGate'
import { SoundToggle } from '@/components/SoundToggle'

type RevealPhase = 'closed' | 'opening' | 'revealing' | 'open'

export default function App() {
  const [phase, setPhase] = useState<RevealPhase>('closed')
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/audio/jungle-ambient.mp3')
    audio.loop = true
    audio.volume = 0.45
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const playSound = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      await audio.play()
      setSoundOn(true)
    } catch {
      setSoundOn(false)
    }
  }, [])

  const pauseSound = useCallback(() => {
    audioRef.current?.pause()
    setSoundOn(false)
  }, [])

  const onRevealStart = useCallback(() => {
    setPhase('opening')
    document.body.classList.remove('is-locked')
    void playSound()
  }, [playSound])

  const onDissolveStart = useCallback(() => {
    setPhase('revealing')
  }, [])

  const onOpened = useCallback(() => {
    setPhase('open')
  }, [])

  const toggleSound = useCallback(() => {
    if (soundOn) pauseSound()
    else void playSound()
  }, [soundOn, pauseSound, playSound])

  const scrollToDetails = () => {
    document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })
  }

  const showInside = phase !== 'closed'
  const showGate = phase !== 'open'

  return (
    <div className="relative min-h-svh bg-[#f6f0e4] text-[#2c2118]">
      <AnimatePresence>
        {showGate && (
          <SoundGate
            key="gate"
            onRevealStart={onRevealStart}
            onDissolveStart={onDissolveStart}
            onOpened={onOpened}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showInside && (
          <motion.div
            key="inside"
            initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
            animate={{
              opacity: phase === 'opening' ? 0.55 : 1,
              scale: phase === 'opening' ? 0.97 : 1,
              filter: phase === 'opening' ? 'blur(4px)' : 'blur(0px)',
            }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <LeafDrift />

            <main className="relative z-10">
              <JungleHero onScrollToDetails={scrollToDetails} />

              <div className="relative bg-gradient-to-b from-[#f6f0e4] via-[#1a3a2a] to-[#05160e] text-[#fff8e7]">
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
                  <Fireflies />
                </div>
                <AnimalMoments />
                <EventDetails />
              </div>
            </main>

            <footer className="relative z-10 bg-[#05160e] px-5 pb-20 pt-6 text-center text-sm text-[#7dcea0]/80">
              With warm wishes · 15 December 2026
            </footer>

            {(phase === 'revealing' || phase === 'open') && (
              <SoundToggle soundOn={soundOn} onToggle={toggleSound} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
