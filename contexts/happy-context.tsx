"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface HappyContextType {
  isHappy: boolean
  setIsHappy: (happy: boolean) => void
}

const HappyContext = createContext<HappyContextType | undefined>(undefined)

let happyListeners: ((isHappy: boolean) => void)[] = []

export function subscribeToHappyMode(callback: (isHappy: boolean) => void) {
  happyListeners.push(callback)
  return () => {
    happyListeners = happyListeners.filter((cb) => cb !== callback)
  }
}

function notifyListeners(isHappy: boolean) {
  happyListeners.forEach((cb) => cb(isHappy))
}

export function HappyProvider({ children }: { children: ReactNode }) {
  const [isHappy, setIsHappy] = useState(false)

  const handleSetIsHappy = (happy: boolean) => {
    setIsHappy(happy)
    notifyListeners(happy)
  }

  return <HappyContext.Provider value={{ isHappy, setIsHappy: handleSetIsHappy }}>{children}</HappyContext.Provider>
}

export function useHappy() {
  const context = useContext(HappyContext)
  if (!context) {
    throw new Error("useHappy must be used within HappyProvider")
  }
  return context
}
