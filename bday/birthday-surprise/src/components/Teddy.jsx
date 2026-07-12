import React from 'react'
import { motion } from 'framer-motion'

/**
 * A cute, simple SVG teddy bear. Supports sad (tears) and dancing states.
 */
export default function Teddy({ size = 150, sad = false, dance = false, flip = false }) {
  return (
    <motion.div
      style={{ width: size, height: size, transform: flip ? 'scaleX(-1)' : 'none' }}
      animate={dance ? { rotate: [0, -8, 8, -8, 0], y: [0, -10, 0, -10, 0] } : { y: [0, -5, 0] }}
      transition={dance ? { repeat: Infinity, duration: 0.6 } : { repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        {/* ears */}
        <circle cx="55" cy="40" r="24" fill="#D9A066" stroke="#B77A3F" strokeWidth="3" />
        <circle cx="145" cy="40" r="24" fill="#D9A066" stroke="#B77A3F" strokeWidth="3" />
        <circle cx="55" cy="40" r="11" fill="#F3D9B1" />
        <circle cx="145" cy="40" r="11" fill="#F3D9B1" />

        {/* head */}
        <circle cx="100" cy="85" r="55" fill="#E4B37C" stroke="#B77A3F" strokeWidth="3" />

        {/* muzzle */}
        <ellipse cx="100" cy="100" rx="26" ry="20" fill="#F3D9B1" stroke="#C99257" strokeWidth="2" />

        {/* eyes */}
        {sad ? (
          <>
            <path d="M78 78 Q84 72 90 78" stroke="#5C3A21" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M110 78 Q116 72 122 78" stroke="#5C3A21" strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="84" cy="78" r="5" fill="#5C3A21" />
            <circle cx="116" cy="78" r="5" fill="#5C3A21" />
          </>
        )}

        {/* tears */}
        {sad && (
          <>
            <motion.ellipse
              cx="80" cy="95" rx="4" ry="7" fill="#8FD3FF"
              animate={{ cy: [90, 130], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: 0.1 }}
            />
            <motion.ellipse
              cx="120" cy="95" rx="4" ry="7" fill="#8FD3FF"
              animate={{ cy: [90, 130], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: 0.6 }}
            />
          </>
        )}

        {/* nose + mouth */}
        <ellipse cx="100" cy="95" rx="7" ry="5" fill="#5C3A21" />
        {sad ? (
          <path d="M88 112 Q100 106 112 112" stroke="#8A5A2E" strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M88 108 Q100 118 112 108" stroke="#8A5A2E" strokeWidth="3" fill="none" strokeLinecap="round" />
        )}

        {/* body */}
        <ellipse cx="100" cy="165" rx="42" ry="34" fill="#E4B37C" stroke="#B77A3F" strokeWidth="3" />
        <ellipse cx="100" cy="168" rx="20" ry="16" fill="#F3D9B1" />

        {/* arms */}
        <circle cx="52" cy="150" r="16" fill="#E4B37C" stroke="#B77A3F" strokeWidth="3" />
        <circle cx="148" cy="150" r="16" fill="#E4B37C" stroke="#B77A3F" strokeWidth="3" />
      </svg>
    </motion.div>
  )
}
