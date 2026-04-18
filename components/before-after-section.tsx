"use client"

import { useState } from "react"
import Image from "next/image"

const comparisons = [
  {
    id: 1,
    title: "Wedding Portrait",
    category: "Color Correction",
    before: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=70&sat=-100",
    after: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  },
  {
    id: 2,
    title: "Outdoor Ceremony",
    category: "Light Enhancement",
    before: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=70&sat=-100",
    after: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80",
  },
  {
    id: 3,
    title: "Couple Session",
    category: "Skin Retouching",
    before: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=70&sat=-100",
    after: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80",
  },
]

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100))
    setSliderPosition(percent)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.clientX, rect)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const rect = e.currentTarget.getBoundingClientRect()
    handleMove(e.touches[0].clientX, rect)
  }

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden rounded-xl cursor-ew-resize select-none"
      onMouseMove={handleMouseMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* After Image (Background) */}
      <Image
        src={after}
        alt={`${title} - After editing`}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      
      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <Image
          src={before}
          alt={`${title} - Before editing`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        {/* Slider Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <div className="flex gap-0.5">
            <div className="w-0.5 h-4 bg-foreground/40 rounded-full" />
            <div className="w-0.5 h-4 bg-foreground/40 rounded-full" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/60 text-white text-xs font-medium px-3 py-1 rounded-full">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-white text-foreground text-xs font-medium px-3 py-1 rounded-full">
        After
      </div>
    </div>
  )
}

export function BeforeAfterSection() {
  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Portfolio</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-4 mb-6 text-balance">
            See the Transformation
          </h2>
          <p className="text-muted-foreground text-lg">
            Drag the slider to compare before and after. Every edit is crafted to enhance while preserving the natural beauty of your shots.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {comparisons.map((comparison) => (
            <div key={comparison.id} className="space-y-4">
              <BeforeAfterSlider
                before={comparison.before}
                after={comparison.after}
                title={comparison.title}
              />
              <div className="text-center">
                <h3 className="font-semibold">{comparison.title}</h3>
                <p className="text-sm text-muted-foreground">{comparison.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
