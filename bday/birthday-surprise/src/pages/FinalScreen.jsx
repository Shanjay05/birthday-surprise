import React from 'react'
import { motion } from 'framer-motion'

export default function FinalScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="relative z-10 min-h-screen w-full flex items-center justify-center px-6 py-16 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="glass-card rounded-[2.5rem] px-8 py-14 sm:px-14 max-w-lg w-full"
      >
        <motion.span
          className="text-5xl inline-block mb-6"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          ❤️
        </motion.span>

        <p className="font-cute text-lg sm:text-xl text-[#7A3B54] leading-relaxed mb-6">
          Thank you for making my day happier.
        </p>

        <p className="font-script text-3xl sm:text-4xl text-heart-red text-shadow-soft mb-2">
          Once again,
        </p>
        <p className="font-script text-3xl sm:text-4xl text-heart-red text-shadow-soft mb-6">
          Happy Birthday Bujuk Bujuk 🩵😙
        </p>

        <p className="font-cute text-base sm:text-lg text-[#7A3B54] leading-relaxed">
          Stay blessed.
          <br />
          Stay happy.
          <br />
          Keep smiling forever.
          <br />
          You deserve all the happiness in the world.
        </p>

        <motion.span
          className="text-4xl inline-block mt-8"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.8, delay: 0.4 }}
        >
          ❤️
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
