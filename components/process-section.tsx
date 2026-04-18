import { MessageCircle, Upload, Palette, Download } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Get in Touch",
    description: "Reach out via WhatsApp with your project details. We'll discuss your style preferences and requirements.",
  },
  {
    icon: Upload,
    step: "02",
    title: "Upload Your Files",
    description: "Share your raw files through our secure upload link. We support all major RAW formats and video codecs.",
  },
  {
    icon: Palette,
    step: "03",
    title: "We Edit, You Review",
    description: "Our expert editors transform your files. Review the results and request any adjustments until you're happy.",
  },
  {
    icon: Download,
    step: "04",
    title: "Download & Deliver",
    description: "Download your polished files in your preferred format. Ready to wow your clients.",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-background/60 uppercase tracking-wider">How It Works</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-4 mb-6 text-balance">
            Simple Process, Stunning Results
          </h2>
          <p className="text-background/70 text-lg">
            From raw files to polished deliverables in just four simple steps. We make professional editing effortless.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={item.step} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-px bg-background/20" />
              )}
              
              <div className="relative text-center">
                {/* Icon */}
                <div className="w-24 h-24 bg-background text-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10" />
                </div>
                
                {/* Step Number */}
                <span className="text-sm font-medium text-background/40">{item.step}</span>
                
                {/* Title */}
                <h3 className="text-xl font-semibold mt-2 mb-3">{item.title}</h3>
                
                {/* Description */}
                <p className="text-background/70 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
