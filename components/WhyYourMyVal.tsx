'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface CardProps {
  title: string
  text: string
  index: number
}

function Card({ title, text, index }: CardProps) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
      }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-rose-400/30 transition-all duration-500 group"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
          <span className="text-white font-semibold text-lg">✨</span>
        </div>
        <div>
          <h3 className="text-xl font-light text-white mb-2">{title}</h3>
          <p className="text-gray-400 font-light leading-relaxed">{text}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function WhyYourMyVal() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const reasons = [
    {
      title: 'Real & Intentional',
      text: 'No grand gestures, no performance. Just authentic moments and genuine care.',
    },
    {
      title: 'Calming Presence',
      text: 'You have this quiet way of making things feel effortless and right.',
    },
    {
      title: 'Shared Comfort',
      text: 'We get each other. The silences are easy, the conversations flow naturally.',
    },
    {
      title: 'Showing Up',
      text: 'You\'re the kind of person who actually follows through. That matters.',
    },
  ]

  return (
    <section ref={ref} className="relative min-h-screen bg-black py-20 px-4 flex items-center">
      <div className="absolute inset-0 bg-gradient-to-b from-rose-900/10 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4 text-balance">
            Why You're My Val
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-400 to-pink-300" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <Card key={i} {...reason} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
