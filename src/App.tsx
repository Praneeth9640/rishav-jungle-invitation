import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimalMoments } from '@/components/AnimalMoments'
import { EventDetails } from '@/components/EventDetails'
import { Fireflies } from '@/components/Fireflies'
import { LeafDrift } from '@/components/LeafDrift'
import { JungleHero } from '@/components/ui/JungleHero'
import { SoundGate } from '@/components/SoundGate'
import { SoundToggle } from '@/components/SoundToggle'

export default function App() {
  const [opened, setOpened] = useState(false)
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

  const openInvite = useCallback(async () => {
    setOpened(true)
    document.body.classList.remove('is-locked')
    await playSound()
  }, [playSound])

  const toggleSound = useCallback(() => {
    if (soundOn) pauseSound()
    else void playSound()
  }, [soundOn, pauseSound, playSound])

  const scrollToDetails = () => {
    document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-svh bg-[#05160e] text-[#fff8e7]">
      <AnimatePresence mode="wait">
        {!opened && <SoundGate key="gate" onOpen={() => void openInvite()} />}
      </AnimatePresence>

      {opened && (
        <>
          <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
            <div
              className="absolute inset-0 bg-cover bg-[center_40%] opacity-40"
              style={{ backgroundImage: "url('/images/jungle-canopy.jpg')" }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,#05160ef5_0%,#0a2418f2_45%,#05160e_100%)]" />
          </div>

          <Fireflies />
          <LeafDrift />

          <main className="relative z-10">
            <JungleHero onScrollToDetails={scrollToDetails} />
            <AnimalMoments />
            <EventDetails />
          </main>

          <footer className="relative z-10 px-5 pb-20 pt-6 text-center text-sm text-[#7dcea0]/80">
            With warm wishes · 15 December 2026
          </footer>

          <SoundToggle soundOn={soundOn} onToggle={toggleSound} />
        </>
      )}
    </div>
  )
}
