import React, { useState } from 'react'
import SectionTitle from '../components/SectionTitle'
import Icon from '../components/Icon'
import { WaveTop, BlobShape2 } from '../components/VectorDesigns'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' or 'error'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData)
      setSubmitStatus('success')
      setIsSubmitting(false)

      // Reset form after success
      setFormData({ name: '', contact: '', message: '' })

      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 1000)
  }

  return (
    <section id="contact" className="py-16 bg-gray-50 relative overflow-hidden">
      {/* Decorative Wave */}
      <WaveTop className="absolute top-0 left-0 w-full h-16 text-white -mt-1" />

      {/* Decorative Blob */}
      <BlobShape2 className="absolute bottom-10 right-10 w-80 h-80 text-primary/5" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionTitle title="Reserve a Table" subtitle="Or send us a message" />
        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow">
            <div className="grid gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone or Email *
                </label>
                <input
                  id="contact"
                  name="contact"
                  type="text"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="your@email.com or +1234567890"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message or Reservation Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                  rows="4"
                  placeholder="I'd like to reserve a table for 4 people on Friday at 7 PM..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitStatus === 'success' && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-sm">
                  ✓ Thank you! We'll get back to you soon.
                </div>
              )}
            </div>
          </form>

          <div className="bg-white p-6 rounded-2xl shadow space-y-6">
            <div>
              <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Icon name="location" className="w-5 h-5 text-primary" />
                <span>Visit Us</span>
              </h4>
              <p className="text-gray-600 ml-7">123 Flavor Street, Food City</p>
              <div className="flex items-center gap-2 mt-2 ml-7">
                <Icon name="clock" className="w-4 h-4 text-gray-400" />
                <p className="text-gray-600 text-sm">Mon - Sun: 11:00 AM - 11:00 PM</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-3">Contact</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-gray-600">
                  <Icon name="phone" className="w-5 h-5 text-primary" />
                  <a href="tel:+15551234567" className="hover:text-primary transition-colors">+1 (555) 123-4567</a>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Icon name="email" className="w-5 h-5 text-primary" />
                  <a href="mailto:hello@bistro.example" className="hover:text-primary transition-colors">hello@bistro.example</a>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <iframe
                title="Restaurant Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841!2d-73.98731!3d40.74844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzU0LjQiTiA3M8KwNTknMTQuMyJX!5e0!3m2!1sen!2sus!4v1234567890"
                className="w-full h-56 rounded-lg border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
