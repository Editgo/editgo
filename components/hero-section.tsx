"use client"

import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80')`,
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium">Trusted by 500+ Photographers Worldwide</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6 text-balance leading-tight">
          Professional Editing for
          <br />
          <span className="italic">Unforgettable Moments</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 text-pretty">
          Premium photo and video editing services for wedding photographers, studios, and content creators. 
          Fast delivery. Consistent quality. Your style, perfected.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-white text-foreground hover:bg-white/90 h-14 px-8 text-base" asChild>
            <a
              href="https://wa.me/1234567890?text=Hi! I'd like to claim my free sample edit."
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Free Sample Edit
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-transparent border-white/30 text-white hover:bg-white/10 h-14 px-8 text-base"
            asChild
          >
            <a href="#portfolio">
              <Play className="mr-2 h-5 w-5" />
              View Our Work
            </a>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-semibold text-white">24h</div>
            <div className="text-white/60 text-sm mt-1">Fast Turnaround</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-semibold text-white">10K+</div>
            <div className="text-white/60 text-sm mt-1">Photos Edited</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-semibold text-white">100%</div>
            <div className="text-white/60 text-sm mt-1">Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  )
}
