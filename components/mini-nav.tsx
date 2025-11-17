"use client"

export function MiniNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4abc2f15-e7a4-4dbc-bf75-dbad7d3e0adf-removebg-preview-e8iEoZeYnd8t1AATMejtG9OzSn8UYI.png"
            alt="Lúmina Labs"
            className="w-8 h-8 object-contain"
          />
          <p className="text-base font-light text-foreground">Lúmina Labs</p>
        </div>
      </div>
    </nav>
  )
}
