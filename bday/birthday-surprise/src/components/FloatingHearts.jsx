import React, { useMemo } from 'react'

/**
 * Ambient background: floating hearts + tiny sparkles + soft glow blobs.
 * Pure CSS animation (cheap, no re-renders) so it never causes lag.
 */
export default function FloatingHearts({ density = 18, sparkles = 14 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: density }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 22,
        duration: 9 + Math.random() * 10,
        delay: Math.random() * 10,
        opacity: 0.35 + Math.random() * 0.5,
        emoji: Math.random() > 0.5 ? '💗' : Math.random() > 0.5 ? '💕' : '🩷',
      })),
    [density]
  )

  const dots = useMemo(
    () =>
      Array.from({ length: sparkles }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 3 + Math.random() * 5,
        duration: 2.5 + Math.random() * 3,
        delay: Math.random() * 4,
      })),
    [sparkles]
  )

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* soft glow blobs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-soft-rose/40 blur-3xl" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-lavender/40 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-sky-accent/30 blur-3xl" />

      {/* floating hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-0 animate-floatUp select-none"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}

      {/* tiny sparkles */}
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-white animate-sparkle"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            boxShadow: '0 0 8px 2px rgba(255,255,255,0.8)',
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
