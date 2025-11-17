"use client"

import { motion } from "framer-motion"

export function LuminaLogo() {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Isotipo - Two flowing forms representing AI-human connection */}
      <motion.svg
        width="80"
        height="80"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left flowing form (slightly smaller - being guided) */}
        <motion.path
          d="M 25 80 Q 20 60, 25 40 Q 30 20, 35 15 Q 38 12, 40 15 Q 42 18, 40 25 Q 35 45, 30 65 Q 28 75, 25 80 Z"
          fill="url(#gradient1)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Right flowing form (slightly larger - guiding) */}
        <motion.path
          d="M 55 85 Q 50 60, 55 35 Q 60 15, 65 10 Q 68 7, 70 10 Q 72 13, 70 20 Q 65 45, 60 70 Q 58 80, 55 85 Z"
          fill="url(#gradient2)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
        />

        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.70 0.18 70)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="oklch(0.65 0.15 75)" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.65 0.15 75)" stopOpacity="1" />
            <stop offset="100%" stopColor="oklch(0.60 0.12 80)" stopOpacity="0.9" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Logotipo */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold tracking-tight">
          Lúmina <span className="font-light">Labs</span>
        </h1>
      </motion.div>
    </div>
  )
}
