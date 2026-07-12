import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Cat from '../components/Cat'
import GlowButton from '../components/GlowButton'

export default function Page1Question({ onNext }) {
  const [status, setStatus] = useState('idle') // idle | no | yes

  useEffect(() => {
    if (status === 'no') {
      const t = setTimeout(() => setStatus('idle'), 2000)
      return () => clearTimeout(t)
    }
    if (status === 'yes') {
      const t = setTimeout(() => onNext(), 2000)
      return () => clearTimeout(t)
    }
  }, [status, onNext])

  return (
    <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-6 text-center">
      <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-[2.5rem] px-8 py-12 sm:px-14 sm:py-16 max-w-md w-full"
          >
            <motion.h1
              className="font-script text-4xl sm:text-5xl text-heart-red text-shadow-soft mb-10"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
            >
              Wanted a Surprise? 🎁💕
            </motion.h1>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <GlowButton onClick={() => setStatus('yes')} className="animate-glowPulse rounded-full">
                ❤️ Yes
              </GlowButton>
              <GlowButton onClick={() => setStatus('no')} variant="secondary" className="rounded-full">
                🙈 No
              </GlowButton>
            </div>
          </motion.div>
        )}

        {status === 'no' && (
          <motion.div
            key="no"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <Cat mood="angry" />
            <p className="font-cute text-2xl sm:text-3xl font-semibold text-heart-red text-shadow-soft">
              How dare you? 😾💢
            </p>
          </motion.div>
        )}

        {status === 'yes' && (
          <motion.div
            key="yes"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(6px)' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <Cat mood="happy" />
            <p className="font-cute text-2xl sm:text-3xl font-semibold text-heart-red text-shadow-soft">
              That's my good girl. 🥹🩵
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
