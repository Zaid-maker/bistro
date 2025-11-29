import React from 'react'
import SectionTitle from '../components/SectionTitle'
import { motion } from 'framer-motion'
import { WaveTop, GeometricPattern } from '../components/VectorDesigns'

export default function AboutSection() {
  return (
    <section id="about" className="py-16 relative">
      {/* Decorative Wave at Top */}
      <WaveTop className="absolute top-0 left-0 w-full h-16 text-gray-50 -mt-1" />

      {/* Background Pattern */}
      <GeometricPattern className="absolute top-20 right-0 w-64 h-64 text-primary opacity-30" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionTitle title="About Us" subtitle="A little story about our kitchen" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8 items-center"
        >
          <div className="space-y-4">
            <p className="text-gray-600 text-lg leading-relaxed">
              We are a small kitchen with big dreams. Our chefs blend tradition and innovation to craft dishes that comfort and surprise.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every ingredient is carefully selected, every dish is prepared with passion, and every guest is treated like family.
            </p>
          </div>
          <div className="relative">
            {/* Decorative circle behind image */}
            <div className="absolute -top-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
            <img src="/assets/chef.jpg" alt="Our talented chef" className="rounded-2xl w-full object-cover h-64 shadow-xl" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
