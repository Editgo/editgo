import Image from "next/image"
import { Star, Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Partha Chakraborty",
    role: "Wedding Photographer",
    location: "Kolkata",
    image: "/images/partha-chakraborty.jpg",
    quote: "Edit Go has transformed my workflow. I used to spend 40+ hours editing a wedding, now I deliver to clients in half the time with better results. The consistency is unmatched.",
    rating: 5,
  },
  {
    name: "Sudip Basu",
    role: "Studio Owner",
    location: "Howrah",
    image: "/images/sudip-basu.jpg",
    quote: "We've been outsourcing to Edit Go for 2 years now. They understand our style perfectly and deliver consistently. Our clients can't tell the difference—that's the best compliment.",
    rating: 5,
  },
  {
    name: "Monalisa Pal",
    role: "Content Creator",
    location: "Kolkata",
    image: "/images/monalisa-pal.jpg",
    quote: "The 24-hour turnaround is a game-changer for my social media content. Quality is always top-notch, and their team is incredibly responsive. Highly recommend!",
    rating: 5,
  },
]

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "1M+", label: "Photos Edited" },
  { value: "4.9", label: "Average Rating" },
  { value: "50+", label: "Countries Served" },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Testimonials</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-4 mb-6 text-balance">
            Trusted by Photographers Worldwide
          </h2>
          <p className="text-muted-foreground text-lg">
            {"Don't just take our word for it. Here's what our clients have to say about working with us."}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border bg-card">
              <CardContent className="p-8">
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-muted-foreground/20 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-foreground mb-6 leading-relaxed">{testimonial.quote}</p>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-semibold">{stat.value}</div>
              <div className="text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
