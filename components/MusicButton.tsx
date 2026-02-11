'use client'

import React from "react"

import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function MusicButton() {
  const [isMuted, setIsMuted] = useState(true)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const handleInteraction = () => {
      setHasInteracted(true)
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('scroll', handleInteraction)
    }

    window.addEventListener('click', handleInteraction)
    window.addEventListener('scroll', handleInteraction)

    return () => {
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('scroll', handleInteraction)
    }
  }, [])

  const toggleMusic = (e: React.MouseEvent) => {
    e.stopPropagation()

    if (!hasInteracted) {
      setHasInteracted(true)
    }

    if (isMuted && audioRef.current) {
      audioRef.current.play().catch(() => {
        console.log('Audio playback not allowed yet')
      })
      setIsMuted(false)
    } else if (audioRef.current) {
      audioRef.current.pause()
      setIsMuted(true)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/afro-rb-instrumental.mp3"
        loop
        playsInline
      />

      <motion.button
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 bg-white/5 backdrop-blur-md hover:bg-white/10 border border-white/20 rounded-full p-3 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-rose-300" />
        ) : (
          <Volume2 className="w-5 h-5 text-rose-300" />
        )}
      </motion.button>
    </>
  )
}
