import { ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium">Free Sample Edit • No Credit Card Required</span>
        </div>

        {/* Headline */}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 text-balance">
          Ready to Elevate Your Photography Business?
        </h2>

        {/* Subheadline */}
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
          Send us 5 photos and see the quality for yourself. No strings attached. 
          If you love the results, we'll handle your entire gallery.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="h-14 px-8 text-base" asChild>
            <a
              href="https://wa.me/1234567890?text=Hi! I'd like to claim my free sample edit."
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat on WhatsApp
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="h-14 px-8 text-base"
            asChild
          >
            <a href="mailto:hello@pixelcraftstudio.com">
              Send an Email
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>

        {/* Trust Note */}
        <p className="text-sm text-muted-foreground mt-8">
          Typically respond within 2 hours • Available 7 days a week
        </p>
      </div>
    </section>
  )
}
