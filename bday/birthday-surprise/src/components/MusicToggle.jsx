import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Soft romantic instrumental background music with a mute/unmute button.
 * Drop your own royalty-free instrumental mp3 at: public/music/romantic-instrumental.mp3
 * Most browsers block autoplay-with-sound until the user interacts with the page,
 * so we quietly try to autoplay muted-safe, then unlock full audio on first tap/click.
 */
export default function MusicToggle() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    const tryAutoplay = async () => {
      if (!audioRef.current) return
      try {
        audioRef.current.volume = 0.35
        await audioRef.current.play()
        setPlaying(true)
        setUnlocked(true)
      } catch (err) {
        // Autoplay blocked — will start on first user interaction instead.
        setPlaying(false)
      }
    }
    tryAutoplay()

    const unlockOnInteract = () => {
      if (!unlocked && audioRef.current) {
        audioRef.current.volume = 0.35
        audioRef.current
          .play()
          .then(() => {
            setPlaying(true)
            setUnlocked(true)
          })
          .catch(() => {})
      }
      window.removeEventListener('pointerdown', unlockOnInteract)
    }
    window.addEventListener('pointerdown', unlockOnInteract)
    return () => window.removeEventListener('pointerdown', unlockOnInteract)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} loop preload="auto">
        <source src="/music/romantic-instrumental.mp3" type="audio/mpeg" />
      </audio>
      <motion.button
        onClick={toggle}
        whileTap={{ scale: 0.9 }}
        aria-label={playing ? 'Mute background music' : 'Play background music'}
        className="fixed top-4 right-4 z-50 glass-card glow-btn rounded-full w-11 h-11 flex items-center justify-center text-lg shadow-md"
      >
        {playing ? '🔊' : '🔇'}
      </motion.button>
    </>
  )
}
