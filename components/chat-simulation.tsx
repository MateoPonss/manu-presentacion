"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle, Send } from 'lucide-react'

const conversation = [
  { role: "user", text: "Hoy fue un día difícil..." },
  { role: "manu", text: "Te escucho. ¿Qué pasó que te hizo sentir así?" },
  { role: "user", text: "Me siento abrumado con todo" },
  {
    role: "manu",
    text: "Es completamente válido sentirse así. ¿Querés hablar sobre qué te está abrumando específicamente?",
  },
  { role: "user", text: "Gracias por escucharme" },
  { role: "manu", text: "Siempre estoy acá para vos. Recordá que no estás solo en esto. 💛" },
]

export function ChatSimulation() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [messages, setMessages] = useState<typeof conversation>([])
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (isPlaying && currentIndex < conversation.length) {
      const timer = setTimeout(
        () => {
          setMessages((prev) => [...prev, conversation[currentIndex]])
          setCurrentIndex((prev) => prev + 1)
        },
        currentIndex === 0 ? 500 : 1500,
      )
      return () => clearTimeout(timer)
    } else if (currentIndex >= conversation.length) {
      setTimeout(() => setIsPlaying(false), 1000)
    }
  }, [isPlaying, currentIndex])

  const startSimulation = () => {
    setMessages([])
    setCurrentIndex(0)
    setIsPlaying(true)
  }

  return (
    <section className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-30" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Así se siente hablar con Manu</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Una conversación empática, sin juicios, disponible cuando lo necesites
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-card border border-border rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-6 min-h-[400px] max-h-[500px] overflow-y-auto space-y-4 bg-secondary/20">
            <AnimatePresence mode="popLayout">
              {messages.length === 0 && !isPlaying && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center h-[350px] text-muted-foreground"
                >
                  <div className="text-center space-y-4">
                    <MessageCircle className="h-16 w-16 mx-auto opacity-20" />
                    <p>Iniciá la simulación para ver una conversación de ejemplo</p>
                  </div>
                </motion.div>
              )}

              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                      message.role === "user"
                        ? "bg-accent text-accent-foreground rounded-br-sm"
                        : "bg-card border border-border text-foreground rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm md:text-base leading-relaxed">{message.text}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="p-6 bg-secondary/30 border-t border-border">
            <Button
              onClick={startSimulation}
              disabled={isPlaying}
              className="w-full bg-secondary hover:bg-secondary/80 text-foreground text-sm"
              size="sm"
            >
              {isPlaying ? (
                <>
                  <span className="animate-pulse">Conversando...</span>
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  {messages.length > 0 ? "Ver de nuevo" : "Iniciar simulación"}
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
