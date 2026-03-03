"use client"

import { useState, useEffect } from "react"

interface CountdownTime {
  hours: number
  minutes: number
  seconds: number
}

export function useCountdown(targetHours = 47): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    hours: targetHours,
    minutes: 23,
    seconds: 45,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev
        seconds -= 1
        if (seconds < 0) {
          seconds = 59
          minutes -= 1
        }
        if (minutes < 0) {
          minutes = 59
          hours -= 1
        }
        if (hours < 0) {
          return { hours: targetHours, minutes: 59, seconds: 59 }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [targetHours])

  return timeLeft
}
