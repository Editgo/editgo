"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does the free sample edit work?",
    answer: "Send us up to 5 photos via WhatsApp, and we'll edit them for free within 24 hours. This lets you experience our quality and style before committing to a larger project. No credit card or payment required.",
  },
  {
    question: "What file formats do you accept?",
    answer: "We accept all major RAW formats including CR2, CR3, NEF, ARW, DNG, and RAF. For video, we support MP4, MOV, and most professional codecs. We deliver in JPEG, TIFF, or your preferred format.",
  },
  {
    question: "How do I share large files with you?",
    answer: "We'll provide you with a secure upload link through Google Drive, Dropbox, or WeTransfer. For recurring clients, we can set up a dedicated folder for seamless file sharing.",
  },
  {
    question: "What's your typical turnaround time?",
    answer: "Standard delivery is 24-48 hours for photo editing and 3-5 days for video editing. We also offer rush delivery (12-24 hours) for urgent projects at an additional fee.",
  },
  {
    question: "Can you match my existing editing style?",
    answer: "Absolutely! Send us 5-10 reference images showing your preferred style, and we'll create a custom preset that matches your look. We can also work with your existing Lightroom presets.",
  },
  {
    question: "What if I'm not satisfied with the edits?",
    answer: "We offer unlimited revisions until you're completely satisfied. If you're still not happy after revisions, we'll refund your payment in full. Your satisfaction is guaranteed.",
  },
  {
    question: "Do you offer monthly retainer packages?",
    answer: "Yes! Studios with consistent volume can benefit from our monthly packages with reserved editing capacity, priority delivery, and volume discounts of up to 30%. Contact us for custom quotes.",
  },
  {
    question: "How do you handle confidential client photos?",
    answer: "We take privacy seriously. All files are stored securely and deleted within 30 days of delivery. We can sign NDAs for sensitive projects. Your clients' privacy is protected.",
  },
]

export function FAQSection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">FAQ</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mt-4 mb-6 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about working with us.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card border border-border rounded-lg px-6"
            >
              <AccordionTrigger className="text-left font-medium py-5 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Additional Help */}
        <p className="text-center text-muted-foreground mt-12">
          Still have questions?{" "}
          <a
            href="https://wa.me/1234567890?text=Hi! I have a question about your editing services."
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:no-underline"
          >
            Chat with us on WhatsApp
          </a>
        </p>
      </div>
    </section>
  )
}
