import React from 'react'
import { motion } from 'framer-motion'

export default function GlowButton({ children, onClick, variant = 'primary', className = '', ...rest }) {
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-heart-red to-soft-rose text-white shadow-[0_6px_24px_rgba(255,92,138,0.45)]'
      : 'bg-white/70 text-[#7A3B54] border border-soft-rose'

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className={`glow-btn px-8 py-3 text-base sm:text-lg ${styles} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
