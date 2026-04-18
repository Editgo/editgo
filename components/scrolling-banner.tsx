"use client"

const services = [
  "Wedding Editing",
  "Cinematic Videos", 
  "Album Design",
  "Bulk Processing",
  "Color Grading",
  "Retouching",
  "Rush Delivery",
  "Portrait Editing",
]

export function ScrollingBanner() {
  return (
    <div className="bg-foreground text-background py-4 overflow-hidden">
      <div className="flex animate-marquee">
        {[...services, ...services, ...services].map((service, index) => (
          <div key={index} className="flex items-center whitespace-nowrap">
            <span className="text-sm font-medium uppercase tracking-wider px-8">
              {service}
            </span>
            <span className="text-background/30">•••</span>
          </div>
        ))}
      </div>
    </div>
  )
}
