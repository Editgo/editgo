import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const pricingPlans = [
  {
    name: "Basic Edit",
    price: "₹49",
    unit: "per photo",
    description: "Perfect for quick turnarounds and basic color correction needs.",
    features: [
      "Color correction",
      "Exposure adjustment",
      "White balance fix",
      "Cropping & straightening",
      "48-hour delivery",
    ],
    popular: false,
  },
  {
    name: "Advanced Edit",
    price: "₹149",
    unit: "per photo",
    description: "Comprehensive editing for wedding galleries and portrait sessions.",
    features: [
      "Everything in Basic",
      "Skin retouching",
      "Background cleanup",
      "Object removal",
      "Custom color grading",
      "24-hour delivery",
    ],
    popular: true,
  },
  {
    name: "Premium Edit",
    price: "₹299",
    unit: "per photo",
    description: "High-end retouching for editorial and commercial work.",
    features: [
      "Everything in Advanced",
      "Beauty retouching",
      "Frequency separation",
      "Dodge & burn",
      "Compositing",
      "Priority support",
      "12-hour delivery",
    ],
    popular: false,
  },
]

const videoPricing = [
  {
    name: "Highlight Reel",
    price: "₹499",
    duration: "3-5 min",
    features: ["Color grading", "Music sync", "Transitions", "Title cards"],
  },
  {
    name: "Full Wedding Film",
    price: "₹2999",
    duration: "15-20 min",
    features: ["Full ceremony edit", "Reception highlights", "Audio mixing", "Custom graphics"],
  },
  {
    name: "Album Design",
    price: "₹39",
    duration: "Per Sheet",
    features: ["Custom layouts", "Print-ready files", "3 revisions", "Premium templates"],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Pricing</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-4 mb-6 text-balance">
            Transparent Pricing, No Surprises
          </h2>
          <p className="text-muted-foreground text-lg">
            Simple per-photo pricing with volume discounts. The more you edit, the more you save.
          </p>
        </div>

        {/* Photo Editing Pricing */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : 'border-border'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-semibold">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.unit}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                >
                  <a
                    href={`https://wa.me/1234567890?text=Hi! I'm interested in the ${plan.name} package.`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Video & Album Pricing */}
        <div className="mt-20">
          <h3 className="text-2xl font-semibold text-center mb-10">Video Editing & Album Design</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {videoPricing.map((item) => (
              <Card key={item.name} className="border-border">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-lg">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">{item.duration}</p>
                    </div>
                    <span className="text-2xl font-semibold">{item.price}</span>
                  </div>
                  <ul className="space-y-2">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-green-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Volume Discount Note */}
        <div className="mt-12 text-center p-6 bg-secondary rounded-xl">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Volume Discounts Available:</strong> 500+ photos get 10% off, 1000+ photos get 20% off. 
            Monthly retainer packages available for studios. <a href="#contact" className="underline hover:text-foreground">Contact us</a> for custom quotes.
          </p>
        </div>
      </div>
    </section>
  )
}
