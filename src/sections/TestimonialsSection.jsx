import React from 'react'
import SectionTitle from '../components/SectionTitle'
import testimonials from '../data/testimonials'
import { motion } from 'framer-motion'
import { CurvedLine, DotsPattern } from '../components/VectorDesigns'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 relative">
      {/* Decorative Elements */}
      <CurvedLine className="absolute top-0 left-0 w-full h-20 text-primary" />
      <DotsPattern className="absolute bottom-10 left-10 w-24 h-24 text-secondary" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionTitle title="What Guests Say" subtitle="Real reviews from real guests" />
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-primary/10 text-6xl font-serif">"</div>

              <p className="text-gray-600 relative z-10">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-4 text-sm font-semibold text-gray-700">— {t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
