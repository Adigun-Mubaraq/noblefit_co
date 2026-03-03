"use client"

import { useState, useEffect } from "react"

interface CountdownTime {
  hours: number
  minutes: number
  seconds: number
}

export function useCountdown(targetHour = 16): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    function calculateTimeLeft() {
      const now = new Date()
      const target = new Date()
      
      target.setHours(targetHour, 0, 0, 0)
      
      // If the target hour has already passed today, target the same hour tomorrow
      if (now.getTime() > target.getTime()) {
        target.setDate(target.getDate() + 1)
      }
      
      const difference = target.getTime() - now.getTime()
      
      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft() // Run immediately on mount
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [targetHour])

  return timeLeft
}
