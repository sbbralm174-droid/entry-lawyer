'use client'

import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle subscription logic here
    console.log('Subscribing email:', email)
    setSubscribed(true)
    setEmail('')
    
    // Reset after 3 seconds
    setTimeout(() => {
      setSubscribed(false)
    }, 3000)
  }

  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl shadow-lg p-6 text-white">
      <div className="flex items-center gap-3 mb-4">
        <Mail className="w-6 h-6" />
        <h3 className="font-serif text-xl font-semibold">Legal Insights Newsletter</h3>
      </div>
      
      <p className="mb-6 text-white/90">
        Get the latest legal updates, case studies, and expert advice delivered to your inbox.
      </p>
      
      {subscribed ? (
        <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 text-center">
          <p className="font-semibold">Thank you for subscribing!</p>
          <p className="text-sm mt-1 text-white/80">
            Check your email for confirmation.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-white text-primary-700 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            Subscribe Now
          </button>
          
          <p className="text-xs text-white/70 text-center">
            No spam. Unsubscribe anytime. Privacy protected.
          </p>
        </form>
      )}
    </div>
  )
}