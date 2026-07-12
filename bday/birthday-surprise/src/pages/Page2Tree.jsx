import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlowButton from '../components/GlowButton'

const MESSAGES = [
  'Happy Birthday Bujuk Bujuk 🩵😙',
  'Have a blessed and happy year ahead ❤️',
  'Be happy and stay happy always 💕',
  "I'll always be there to watch your happiness. 🫂",
]

// Fixed positions (in %) for heart-leaf clusters around the canopy — stable across renders.
const LEAF_SPOTS = [
  [50, 18], [38, 22], [62, 22], [30, 30], [70, 30], [44, 16], [56, 16],
  [24, 38], [76, 38], [50, 10], [40, 34], [60, 34], [33, 16], [67, 16],
  [46, 28], [54, 28], [28, 24], [72, 24], [50, 34], [37, 40],
]

const BUTTERFLIES = [
  { left: 20, top: 25, duration: 6, delay: 0 },
  { left: 75, top: 35, duration: 7, delay: 1.2 },
  { left: 50, top: 15, duration: 5.5, delay: 2 },
]

export default function Page2Tree({ onNext }) {
  // stages: seed -> falling -> sprouting -> growing
  const [stage, setStage] = useState('seed')
  const [visibleMessages, setVisibleMessages] = useState(0)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (stage === 'falling') {
      const t = setTimeout(() => setStage('sprouting'), 1100)
      return () => clearTimeout(t)
    }
    if (stage === 'sprouting') {
      const t = setTimeout(() => setStage('growing'), 900)
      return () => clearTimeout(t)
    }
  }, [stage])

  // Reveal messages one by one once the tree starts growing.
  useEffect(() => {
    if (stage !== 'growing') return
    if (visibleMessages >= MESSAGES.length) {
      const t = setTimeout(() => setShowButton(true), 1200)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setVisibleMessages((v) => v + 1), visibleMessages === 0 ? 1000 : 1900)
    return () => clearTimeout(t)
  }, [stage, visibleMessages])

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 overflow-hidden">
      {/* Side messages */}
      <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center gap-8 lg:gap-4">
        <div className="order-2 lg:order-1 w-full lg:w-1/3 flex flex-col gap-4">
          <AnimatePresence>
            {MESSAGES.slice(0, visibleMessages).map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="glass-card rounded-2xl px-5 py-4 text-[#7A3B54] font-medium text-base sm:text-lg text-center lg:text-left"
              >
                {msg}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Tree / seed stage canvas */}
        <div className="order-1 lg:order-2 w-full lg:w-2/3 flex items-center justify-center relative" style={{ minHeight: 420 }}>
          {stage === 'seed' && (
            <motion.button
              onClick={() => setStage('falling')}
              className="relative flex items-center justify-center w-28 h-28 rounded-full glow-btn animate-glowPulse bg-white/50 glass-card"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ y: { repeat: Infinity, duration: 2.2 } }}
            >
              <span className="text-3xl">❤️</span>
              <span className="absolute -bottom-9 text-heart-red font-semibold whitespace-nowrap">Click Me ❤️</span>
            </motion.button>
          )}

          {stage === 'falling' && (
            <div className="relative w-full h-[300px] flex items-end justify-center">
              <motion.span
                className="absolute text-4xl"
                initial={{ y: -80, opacity: 1, scale: 1 }}
                animate={{ y: 200, opacity: [1, 1, 0], scale: [1, 0.7, 0.3] }}
                transition={{ duration: 1.1, ease: 'easeIn' }}
              >
                ❤️
              </motion.span>
              <motion.div
                className="absolute bottom-6 w-24 h-4 rounded-full bg-[#B77A3F]/60"
                initial={{ scaleX: 0.3, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              />
            </div>
          )}

          {stage === 'sprouting' && (
            <div className="relative w-full h-[300px] flex items-end justify-center">
              <div className="absolute bottom-6 w-24 h-4 rounded-full bg-[#B77A3F]/60" />
              {Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute bottom-10 text-lg"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x: Math.cos((i / 14) * Math.PI * 2) * 90,
                    y: Math.sin((i / 14) * Math.PI * 2) * 60 - 40,
                    opacity: 0,
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                >
                  ✨
                </motion.span>
              ))}
            </div>
          )}

          {stage === 'growing' && <GrowingTree />}
        </div>
      </div>

      <AnimatePresence>
        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-10"
          >
            <GlowButton onClick={onNext} className="rounded-full animate-glowPulse">
              Next Surprise ➜
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function GrowingTree() {
  return (
    <motion.div
      className="relative w-full h-[380px] flex items-end justify-center animate-sway origin-bottom"
    >
      {/* ground */}
      <div className="absolute bottom-6 w-40 h-4 rounded-full bg-[#B77A3F]/50" />

      <svg viewBox="0 0 300 320" className="w-full max-w-sm h-[360px]" style={{ overflow: 'visible' }}>
        {/* trunk */}
        <motion.path
          d="M150 300 C148 240 150 190 150 140"
          stroke="#B77A3F"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        {/* branches */}
        {[
          'M150 200 C130 180 110 165 90 150',
          'M150 190 C170 170 190 155 210 140',
          'M150 160 C135 135 120 115 105 95',
          'M150 155 C168 130 185 112 205 95',
        ].map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="#B77A3F"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 1 + i * 0.25, ease: 'easeOut' }}
          />
        ))}
      </svg>

      {/* canopy: hundreds-feel heart leaves */}
      <div className="absolute inset-0">
        {LEAF_SPOTS.map(([left, top], i) => (
          <motion.span
            key={i}
            className="absolute text-heart-red"
            style={{ left: `${left}%`, top: `${top}%`, fontSize: `${14 + (i % 4) * 4}px` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6 + i * 0.05, type: 'spring', stiffness: 300, damping: 12 }}
          >
            💗
          </motion.span>
        ))}

        {/* extra denser fill for a fuller canopy */}
        {LEAF_SPOTS.map(([left, top], i) => (
          <motion.span
            key={`f-${i}`}
            className="absolute text-soft-rose"
            style={{ left: `${(left + 6) % 100}%`, top: `${top + 6}%`, fontSize: `${10 + (i % 3) * 3}px` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.9 + i * 0.05, type: 'spring', stiffness: 300, damping: 12 }}
          >
            💗
          </motion.span>
        ))}
      </div>

      {/* sparkles */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.span
          key={`s-${i}`}
          className="absolute text-sm"
          style={{ left: `${15 + i * 8}%`, top: `${20 + (i % 4) * 10}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 + (i % 3), delay: i * 0.3 }}
        >
          ✨
        </motion.span>
      ))}

      {/* butterflies */}
      {BUTTERFLIES.map((b, i) => (
        <motion.span
          key={`b-${i}`}
          className="absolute text-2xl"
          style={{ left: `${b.left}%`, top: `${b.top}%` }}
          animate={{
            x: [0, 20, -10, 15, 0],
            y: [0, -15, 10, -10, 0],
            rotate: [0, 10, -10, 5, 0],
          }}
          transition={{ repeat: Infinity, duration: b.duration, delay: b.delay, ease: 'easeInOut' }}
        >
          🦋
        </motion.span>
      ))}
    </motion.div>
  )
}
