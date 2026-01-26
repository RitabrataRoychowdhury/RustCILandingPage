'use client'

import { motion } from 'framer-motion'

export default function RotatingGlobe() {
  return (
    <div className="w-48 h-48 mx-auto mb-6 relative">
      <motion.div
        className="w-full h-full rounded-full border-2 border-cyan-400/30 flex items-center justify-center relative overflow-hidden"
        animate={{ rotateZ: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {/* Globe background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full opacity-20" />

        {/* Continents representation */}
        <svg className="w-full h-full" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet">
          <circle cx="100" cy="100" r="95" fill="none" stroke="rgba(34, 197, 255, 0.2)" strokeWidth="2" />

          {/* Latitude lines */}
          {[30, 60, 90, 120, 150].map((x) => (
            <line key={`lat-${x}`} x1={x} y1="20" x2={x} y2="180" stroke="rgba(34, 197, 255, 0.1)" strokeWidth="0.5" />
          ))}

          {/* Longitude lines */}
          {[40, 80, 120, 160].map((y) => (
            <line key={`lon-${y}`} x1="20" y1={y} x2="180" y2={y} stroke="rgba(34, 197, 255, 0.1)" strokeWidth="0.5" />
          ))}

          {/* Simplified continents as circles */}
          <circle cx="80" cy="60" r="12" fill="rgba(0, 255, 255, 0.3)" opacity="0.6" />
          <circle cx="120" cy="100" r="15" fill="rgba(168, 85, 247, 0.3)" opacity="0.6" />
          <circle cx="60" cy="130" r="10" fill="rgba(0, 255, 255, 0.3)" opacity="0.6" />
        </svg>

        {/* Rotating rings */}
        <motion.div
          className="absolute inset-0 rounded-full border border-purple-400/30"
          animate={{ rotateZ: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-cyan-400/20"
          animate={{ rotateZ: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>

      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </div>
  )
}
