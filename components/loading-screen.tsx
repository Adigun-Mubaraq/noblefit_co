"use client"

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-off-black">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-gold/20"></div>
          <div className="absolute inset-0 rounded-full border-t-2 border-gold animate-spin"></div>
        </div>
        <p className="font-serif text-lg tracking-widest text-gold uppercase animate-pulse">
          NOBLEFIT_CO
        </p>
      </div>
    </div>
  )
}
