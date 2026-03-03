"use client"

import { useStore } from "@/lib/store"
import { LoadingScreen } from "./loading-screen"
import { type ReactNode } from "react"

export function StoreHydrator({ children }: { children: ReactNode }) {
  const { isLoading } = useStore()

  if (isLoading) {
    return <LoadingScreen />
  }

  return <>{children}</>
}
