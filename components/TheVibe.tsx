'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function TheVibe() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const floatingShapes = [
    {
      delay: 0,
      x: -100,
      y: 50,
      size: 200,
      color: 'from-rose-500/20 to-pink-500/10',
    },
    {
      delay: 0.5,
      x: 150,
      y: -80,
      size: 300,
      color: 'from-purple-500/15 to-pink-500/15',
    },
    {
      delay: 1,
      x: 100,
      y: 200,
      size: 250,
      color: 'from-red-500/10 to-rose-500/15',
    },
  ]

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-gradient-to-b from-black via-slate-900 to-black py-20 px-4 flex items-center overflow-hidden"
    >
      {/* Animated background shapes */}
      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl bg-gradient-to-r ${shape.color} pointer-events-none`}
          style={{
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            x: [shape.x, shape.x + 100, shape.x],
            y: [shape.y, shape.y - 80, shape.y],
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            ease: 'linear',
          }}
          initial={{
            x: shape.x,
            y: shape.y,
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4 text-balance">
            The Vibe
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-400 to-pink-300" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { emoji: '✨', label: 'Effortless', desc: 'No pressure, no performance' },
            { emoji: '🌙', label: 'Calm & Cool', desc: 'Serene, confident, intentional' },
            { emoji: '💫', label: 'Real Connection', desc: 'Genuine moments matter' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 hover:border-rose-400/30 transition-all duration-500"
            >
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h3 className="text-2xl font-light text-white mb-2">{item.label}</h3>
              <p className="text-gray-400 font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-gradient-to-r from-rose-900/20 to-pink-900/20 backdrop-blur-md border border-rose-400/20 rounded-3xl p-8 text-center"
        >
          <p className="text-gray-200 font-light text-lg leading-relaxed">
            This is about showing up with intention. Making space for something genuine.
            <br />
            Not forcing anything, just letting it be easy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
