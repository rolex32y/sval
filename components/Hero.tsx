'use client'

import { motion } from 'framer-motion'
import FloatingParticles from './FloatingParticles'
import MusicButton from './MusicButton'

export default function Hero() {
  const nameLetters = 'Sarah'.split('')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        ease: 'easeOut',
        delay: 1.2,
      },
    },
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-black via-slate-900 to-black overflow-hidden flex items-center justify-center">
      <FloatingParticles />

      <div className="absolute inset-0 bg-gradient-radial from-rose-900/20 via-transparent to-transparent" />

      <MusicButton />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-7xl md:text-8xl font-light tracking-tight mb-8 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Happy Valentine's Day
        </motion.h1>

        <motion.div
          className="flex justify-center gap-2 md:gap-4 mb-8 text-6xl md:text-7xl font-light tracking-wider"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {nameLetters.map((letter, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-300"
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-gray-300 font-light tracking-wide max-w-2xl mx-auto"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          A small digital surprise, just for you.
        </motion.p>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-rose-400/40 text-3xl">↓</div>
      </motion.div>
    </div>
  )
}
