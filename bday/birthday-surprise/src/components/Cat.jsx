import React from 'react'
import { motion } from 'framer-motion'

/**
 * A cute, simple SVG cat face with two moods: "angry" and "happy".
 * Built from shapes (no external image assets needed).
 */
export default function Cat({ mood = 'happy', size = 220 }) {
  const isAngry = mood === 'angry'

  return (
    <motion.div
      initial={{ scale: 0, y: 60 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 14 }}
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* anger marks */}
      {isAngry && (
        <>
          <motion.span
            className="absolute -top-3 -right-2 text-2xl"
            animate={{ rotate: [0, 15, -10, 0], opacity: [1, 0.6, 1] }}
            transition={{ repeat: Infinity, duration: 0.9 }}
          >
            💢
          </motion.span>
        </>
      )}
      {!isAngry &&
        [0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute text-xl"
            style={{ left: `${10 + i * 35}%`, top: `${-10 - i * 6}%` }}
            animate={{ y: [-4, -18, -4], opacity: [0.9, 0.3, 0.9] }}
            transition={{ repeat: Infinity, duration: 2 + i * 0.4, delay: i * 0.3 }}
          >
            💗
          </motion.span>
        ))}

      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        animate={isAngry ? { rotate: [0, -3, 3, -3, 0] } : { y: [0, -6, 0] }}
        transition={isAngry ? { repeat: Infinity, duration: 0.5 } : { repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        {/* ears */}
        <path d="M40 70 L15 20 L75 50 Z" fill="#FFC1D6" stroke="#FF8FB3" strokeWidth="3" strokeLinejoin="round" />
        <path d="M160 70 L185 20 L125 50 Z" fill="#FFC1D6" stroke="#FF8FB3" strokeWidth="3" strokeLinejoin="round" />
        <path d="M45 62 L32 34 L65 52 Z" fill="#FFE3EE" />
        <path d="M155 62 L168 34 L135 52 Z" fill="#FFE3EE" />

        {/* head */}
        <circle cx="100" cy="115" r="70" fill="#FFF6FA" stroke="#FF8FB3" strokeWidth="3" />

        {/* cheeks */}
        <ellipse cx="55" cy="130" rx="14" ry="9" fill="#FFB3CE" opacity="0.7" />
        <ellipse cx="145" cy="130" rx="14" ry="9" fill="#FFB3CE" opacity="0.7" />

        {/* eyes */}
        {isAngry ? (
          <>
            <path d="M65 100 L90 108" stroke="#7A3B54" strokeWidth="5" strokeLinecap="round" />
            <path d="M135 100 L110 108" stroke="#7A3B54" strokeWidth="5" strokeLinecap="round" />
            <path d="M70 118 L86 118" stroke="#7A3B54" strokeWidth="5" strokeLinecap="round" />
            <path d="M130 118 L114 118" stroke="#7A3B54" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M68 108 Q78 96 88 108" stroke="#7A3B54" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M112 108 Q122 96 132 108" stroke="#7A3B54" strokeWidth="5" fill="none" strokeLinecap="round" />
          </>
        )}

        {/* nose */}
        <path d="M96 132 L104 132 L100 139 Z" fill="#FF8FB3" />

        {/* mouth */}
        {isAngry ? (
          <path d="M85 152 Q100 142 115 152" stroke="#7A3B54" strokeWidth="4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M84 142 Q100 158 116 142" stroke="#7A3B54" strokeWidth="4" fill="none" strokeLinecap="round" />
        )}

        {/* whiskers */}
        <path d="M20 120 L55 116" stroke="#FFB3CE" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 132 L55 132" stroke="#FFB3CE" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M180 120 L145 116" stroke="#FFB3CE" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M180 132 L145 132" stroke="#FFB3CE" strokeWidth="2.5" strokeLinecap="round" />
      </motion.svg>
    </motion.div>
  )
}
