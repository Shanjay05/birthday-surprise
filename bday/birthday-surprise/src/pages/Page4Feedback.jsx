import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Teddy from '../components/Teddy'
import GlowButton from '../components/GlowButton'

// No backend, no API keys — the rating is simply shown back to her on-screen.
export default function Page4Feedback({ onNext }) {
  const [rating, setRating] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const handleSelect = (value) => {
    if (submitted) return
    setRating(value)
    setSubmitted(true)
  }

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden">
      {rating === 10 && submitted && <HeartConfetti />}

      <AnimatePresence mode="wait">
        {!submitted && (
          <motion.div
            key="ask"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card rounded-[2.5rem] px-8 py-12 max-w-lg w-full"
          >
            <h2 className="font-cute text-2xl sm:text-3xl font-semibold text-heart-red text-shadow-soft mb-8">
              Did you enjoy this little surprise? ❤️
            </h2>
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {Array.from({ length: 10 }).map((_, i) => {
                const value = i + 1
                const filled = value <= (hovered || rating)
                return (
                  <motion.button
                    key={value}
                    onMouseEnter={() => setHovered(value)}
                    onMouseLeave={() => setHovered(0)}
                    onClick={() => handleSelect(value)}
                    whileHover={{ scale: 1.25, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Rate ${value} out of 10`}
                    className="text-2xl sm:text-3xl leading-none"
                  >
                    {filled ? '⭐' : '☆'}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}

        {submitted && rating === 10 && (
          <motion.div
            key="ten"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <Teddy size={170} dance />
            <p className="font-cute text-2xl sm:text-3xl font-semibold text-heart-red text-shadow-soft">
              Yayyyy!! Thank youuuuu ❤️🥹🧸
            </p>
            <GlowButton onClick={onNext} className="rounded-full mt-2">
              Continue ➜
            </GlowButton>
          </motion.div>
        )}

        {submitted && rating > 0 && rating < 10 && (
          <motion.div
            key="less"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <Teddy size={160} />
            <p className="font-cute text-xl sm:text-2xl font-semibold text-[#7A3B54] text-shadow-soft">
              Thank you so much for your feedback. It means a lot to me. ❤️
            </p>
            <p className="font-script text-2xl sm:text-3xl text-heart-red">
              Happy Birthday once again, my Bujuk Bujuk. 🩵🎂
            </p>
            <GlowButton onClick={onNext} className="rounded-full mt-2">
              Continue ➜
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function HeartConfetti() {
  const pieces = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 1.5,
    duration: 3 + Math.random() * 2.5,
    size: 14 + Math.random() * 16,
    emoji: ['💗', '💕', '🩷', '❤️'][i % 4],
  }))

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute"
          style={{ left: `${p.left}%`, top: '-10%', fontSize: `${p.size}px` }}
          initial={{ y: '-10vh', opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', opacity: [1, 1, 0], rotate: 360 }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'linear', repeat: Infinity }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  )
}
