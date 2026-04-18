import { Camera, Film, BookOpen, Layers, Sparkles, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Camera,
    title: "Wedding Photo Editing",
    description: "Color correction, skin retouching, background enhancement, and consistent styling across your entire wedding gallery.",
    features: ["Color Grading", "Skin Retouching", "Background Cleanup", "Culling Service"],
  },
  {
    icon: Film,
    title: "Cinematic Video Editing",
    description: "Transform raw footage into cinematic masterpieces with professional color grading, transitions, and audio mixing.",
    features: ["Color Grading", "Audio Mixing", "Motion Graphics", "Highlight Reels"],
  },
  {
    icon: BookOpen,
    title: "Album Design",
    description: "Beautiful, print-ready album layouts that tell your client's story with elegant spreads and premium templates.",
    features: ["Custom Layouts", "Print-Ready Files", "Unlimited Revisions", "Premium Templates"],
  },
  {
    icon: Layers,
    title: "Bulk Photo Editing",
    description: "High-volume editing for events, portraits, and commercial shoots with consistent quality and fast turnaround.",
    features: ["Batch Processing", "Consistent Style", "Quick Delivery", "Volume Discounts"],
  },
  {
    icon: Sparkles,
    title: "Advanced Retouching",
    description: "Detailed beauty retouching, object removal, compositing, and high-end editorial work for demanding projects.",
    features: ["Beauty Retouching", "Object Removal", "Compositing", "HDR Blending"],
  },
  {
    icon: Clock,
    title: "Rush Delivery",
    description: "Need it fast? Our express service delivers your edited photos within 24 hours without compromising quality.",
    features: ["24-Hour Delivery", "Priority Queue", "Direct Communication", "Quality Assured"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Our Services</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-4 mb-6 text-balance">
            Everything You Need to Deliver Stunning Work
          </h2>
          <p className="text-muted-foreground text-lg">
            From quick turnarounds to complex retouching, we handle the editing so you can focus on capturing moments.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="group hover:shadow-lg transition-shadow duration-300 border-border">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
