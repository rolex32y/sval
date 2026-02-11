'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

export default function FinalMoment() {
  const { ref, inView } = useInView({
    threshold: 0.4,
    triggerOnce: true,
  })

  const [hasClicked, setHasClicked] = useState(false)

  const handleSmile = () => {
    setHasClicked(true)

    // Create heart burst
    const container = document.getElementById('heart-burst-container')
    if (container) {
      for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div')
        heart.textContent = '♥'
        heart.className = 'absolute text-3xl pointer-events-none'
        heart.style.left = '50%'
        heart.style.top = '50%'
        heart.style.transform = 'translate(-50%, -50%)'
        container.appendChild(heart)

        const angle = (i / 20) * Math.PI * 2
        const velocity = 8
        const vx = Math.cos(angle) * velocity
        const vy = Math.sin(angle) * velocity
        let x = 0
        let y = 0

        const animate = () => {
          x += vx
          y += vy
          heart.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
          heart.style.opacity = String(Math.max(0, 1 - (Math.abs(x) + Math.abs(y)) / 300))

          if (Math.abs(x) < 300 && Math.abs(y) < 300) {
            requestAnimationFrame(animate)
          } else {
            heart.remove()
          }
        }
        animate()
      }
    }
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-gradient-to-b from-black via-rose-950/20 to-black py-20 px-4 flex items-center justify-center overflow-hidden"
    >
      <div id="heart-burst-container" className="absolute inset-0 pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block mb-8"
            >
              <div className="text-8xl">✨</div>
            </motion.div>

            <h2 className="text-5xl md:text-6xl font-light text-white mb-6">
              That's It
            </h2>
            <p className="text-gray-300 font-light text-lg mb-12">
              Just a moment to celebrate us showing up for each other.
            </p>
          </div>

          <motion.button
            onClick={handleSmile}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="px-12 py-5 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-light text-lg rounded-full hover:shadow-2xl hover:shadow-rose-500/50 transition-all duration-300"
          >
            Smile 🙂
          </motion.button>

          {hasClicked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mt-12"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(244, 114, 182, 0)',
                    '0 0 60px rgba(244, 114, 182, 0.5)',
                    '0 0 20px rgba(244, 114, 182, 0)',
                  ],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block text-5xl"
              >
                ✨
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <p className="text-gray-500 font-light text-sm tracking-widest">
          Made with intention.
        </p>
      </motion.div>
    </section>
  )
}
