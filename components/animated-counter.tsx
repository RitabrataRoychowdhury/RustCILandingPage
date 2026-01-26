'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface AnimatedCounterProps {
  end: number | string
  suffix?: string
  duration?: number
}

export default function AnimatedCounter({ end, suffix = '', duration = 2 }: AnimatedCounterProps) {
  const nodeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof end !== 'number' || !nodeRef.current) return

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let current = 0
        const target = end as number
        const increment = target / (duration * 60)
        const interval = setInterval(() => {
          current += increment
          if (current >= target) {
            current = target
            clearInterval(interval)
          }
          if (nodeRef.current) {
            nodeRef.current.textContent = `${Math.floor(current)}`
          }
        }, 1000 / 60)

        return () => clearInterval(interval)
      }
    })

    observer.observe(nodeRef.current)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <motion.div
      ref={nodeRef}
      className="text-4xl font-bold text-cyan-400"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {typeof end === 'string' ? end : '0'}
      {suffix && <span className="ml-1">{suffix}</span>}
    </motion.div>
  )
}
