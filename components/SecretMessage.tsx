'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'

export default function SecretMessage() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const [isUnlocked, setIsUnlocked] = useState(false)
  const [displayedText, setDisplayedText] = useState('')
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const fullMessage = `No big speeches.
No pressure.
Just a simple choice to show up today and make it feel special.

Happy Valentine's Day, Sarah.`

  useEffect(() => {
    if (isUnlocked) {
      let index = 0
      const interval = setInterval(() => {
        if (index <= fullMessage.length) {
          setDisplayedText(fullMessage.slice(0, index))
          index++
        } else {
          clearInterval(interval)
        }
      }, 30)

      return () => clearInterval(interval)
    }
  }, [isUnlocked, fullMessage])

  const handleUnlock = () => {
    setIsUnlocked(true)
  }

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-black py-20 px-4 flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-900/5 to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {!isUnlocked && inView ? (
            <motion.div
              key="locked"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center gap-8"
            >
              <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
                  One More Thing
                </h2>
                <p className="text-gray-400 font-light text-lg">
                  There's a message waiting for you.
                </p>
              </div>

              <motion.button
                onClick={handleUnlock}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-light rounded-full hover:shadow-lg hover:shadow-rose-500/50 transition-all duration-300"
              >
                ✨ Unlock Message
              </motion.button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {isUnlocked && inView ? (
            <motion.div
              key="unlocked"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Dimmed background effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-3xl"
              />

              {/* Heart particles on unlock */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={`heart-${i}`}
                  className="absolute text-2xl pointer-events-none"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [-50, -200],
                    opacity: [1, 0],
                    x: Math.sin(i) * 100,
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.05,
                    ease: 'easeOut',
                  }}
                >
                  ♥
                </motion.div>
              ))}

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative bg-gradient-to-br from-rose-950/40 to-pink-950/40 backdrop-blur-md border border-rose-400/30 rounded-3xl p-12 md:p-16 text-center"
              >
                <motion.p
                  className="text-gray-100 font-light text-lg md:text-xl leading-relaxed whitespace-pre-wrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  {displayedText}
                  {displayedText.length < fullMessage.length && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="ml-1"
                    >
                      |
                    </motion.span>
                  )}
                </motion.p>

                {displayedText === fullMessage && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1 }}
                    className="mt-8 text-4xl"
                  >
                    💫
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  )
}
