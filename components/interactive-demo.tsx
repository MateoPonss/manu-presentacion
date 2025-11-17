"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function InteractiveDemo() {
  const [isHappy, setIsHappy] = useState(false)

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Probalo vos mismo</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Una simple interacción puede cambiar tu perspectiva
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-card border border-border rounded-3xl p-12 md:p-20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-accent/30" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-accent/30" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30" />

            <AnimatePresence mode="wait">
              {!isHappy ? (
                <motion.div
                  key="sad"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="text-9xl md:text-[12rem] select-none">😔</div>

                  <Button
                    size="lg"
                    onClick={() => setIsHappy(true)}
                    className="text-lg px-8 py-6 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Hacer feliz
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="happy"
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="space-y-8"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: 2,
                    }}
                    className="text-9xl md:text-[12rem] select-none"
                  >
                    😊
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-4"
                  >
                    <p className="text-xl md:text-2xl font-semibold text-primary">¡Así de simple!</p>
                    <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
                      Si una pequeña acción puede iluminarte el día, imaginate lo que puede hacer por vos la
                      comunicación constante y empática
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setIsHappy(false)}
                      className="mt-4 border-primary/50 hover:bg-primary/10"
                    >
                      Intentar de nuevo
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
