"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/1234567890?text=Hi! I'm interested in your editing services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all hover:shadow-xl group"
      aria-label="Chat on WhatsApp"
    >
      <div className="flex items-center gap-3 py-3 px-4 sm:py-4 sm:px-5">
        <MessageCircle className="w-6 h-6" />
        <span className="hidden sm:inline font-medium">Chat with us</span>
      </div>
    </a>
  )
}
