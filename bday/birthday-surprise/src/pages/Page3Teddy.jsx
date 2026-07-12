import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Teddy from '../components/Teddy'
import GlowButton from '../components/GlowButton'

export default function Page3Teddy({ onNext }) {
  // stages: running -> hugging -> sad -> done
  const [stage, setStage] = useState('running')

  useEffect(() => {
    const timers = []
    timers.push(setTimeout(() => setStage('hugging'), 1600))
    timers.push(setTimeout(() => setStage('sad'), 4600))
    timers.push(setTimeout(() => setStage('done'), 8200))
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 overflow-hidden text-center">
      {/* clouds */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {[{ top: 10, left: 10 }, { top: 18, left: 70 }, { top: 6, left: 45 }].map((c, i) => (
          <motion.span
            key={i}
            className="absolute text-5xl opacity-70"
            style={{ top: `${c.top}%`, left: `${c.left}%` }}
            animate={{ x: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 10 + i * 2, ease: 'easeInOut' }}
          >
            ☁️
          </motion.span>
        ))}
      </div>

      <div className="relative w-full max-w-xl h-64 flex items-center justify-center">
        {stage === 'running' && (
          <>
            <motion.div
              className="absolute"
              initial={{ x: '-140%' }}
              animate={{ x: '-6%' }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            >
              <Teddy size={130} />
            </motion.div>
            <motion.div
              className="absolute right-1/2 translate-x-1/2"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
              style={{ marginLeft: 90 }}
            >
              <Teddy size={130} flip />
            </motion.div>
          </>
        )}

        {(stage === 'hugging' || stage === 'sad' || stage === 'done') && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center"
          >
            {stage === 'sad' || stage === 'done' ? (
              <div className="relative">
                <Teddy size={150} sad />
                <div className="absolute -left-10 top-6">
                  <Teddy size={80} flip />
                </div>
              </div>
            ) : (
              <div className="relative">
                <Teddy size={150} />
                <div className="absolute -left-10 top-6">
                  <Teddy size={80} flip />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>

      <div className="mt-8 min-h-[3rem] max-w-md">
        <AnimatePresence mode="wait">
          {stage === 'hugging' && (
            <motion.p
              key="hug-msg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-cute text-xl sm:text-2xl font-semibold text-heart-red text-shadow-soft"
            >
              Sending you the longest virtual hug. 🧸🫂❤️
            </motion.p>
          )}
          {stage === 'sad' && (
            <motion.p
              key="sad-msg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-cute text-xl sm:text-2xl font-semibold text-[#7A3B54] text-shadow-soft"
            >
              Missing you a lot... every single day. 🥺❤️
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {stage === 'done' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6"
          >
            <GlowButton onClick={onNext} className="rounded-full animate-glowPulse">
              One Last Thing ➜
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
