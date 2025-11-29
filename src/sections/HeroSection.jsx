import React from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import { BlobShape1, BlobShape2, DotsPattern, FoodIllustration } from '../components/VectorDesigns'

export default function HeroSection() {
  return (
    <section className="min-h-[80vh] flex items-center relative overflow-hidden" id="home">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient Blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

        {/* Vector Blob Shapes */}
        <BlobShape1 className="absolute top-10 right-20 w-64 h-64 text-primary/10 animate-blob" />
        <BlobShape2 className="absolute bottom-10 left-20 w-80 h-80 text-secondary/10 animate-blob animation-delay-2000" />

        {/* Dots Pattern */}
        <DotsPattern className="absolute top-1/4 right-1/4 w-32 h-32 text-primary" />

        {/* Food Illustration */}
        <FoodIllustration className="absolute bottom-1/4 right-10 w-40 h-40 text-primary opacity-20" />
      </div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
          >
            <Icon name="sparkles" className="w-4 h-4" />
            <span>Fresh & Authentic Cuisine</span>
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight font-display">
            Taste the <span className="text-primary">Authenticity</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-xl">
            Handcrafted dishes made from the freshest ingredients. Reserve a table or order online for pickup.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm">
              <Icon name="chef" className="w-4 h-4 text-primary" />
              <span>Expert Chefs</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm">
              <Icon name="fire" className="w-4 h-4 text-primary" />
              <span>Fresh Daily</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm">
              <Icon name="award" className="w-4 h-4 text-primary" />
              <span>Award Winning</span>
            </div>
          </div>

          <div className="flex gap-4 pt-2">
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-600 transition-all hover:shadow-lg hover:scale-105 font-medium">
              <span>Book a Table</span>
              <svg className="w-4 h-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#menu" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-xl hover:border-primary hover:text-primary transition-all font-medium">
              <Icon name="utensils" className="w-4 h-4" />
              <span>Explore Menu</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-first md:order-last relative"
        >
          {/* Decorative Circle */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl"></div>

          <div className="rounded-3xl overflow-hidden shadow-2xl relative">
            <img src="/assets/hero-food.jpg" alt="Delicious gourmet food" className="w-full h-80 object-cover" />

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <Icon name="star" className="w-5 h-5 text-yellow-400" />
                  <Icon name="star" className="w-5 h-5 text-yellow-400" />
                  <Icon name="star" className="w-5 h-5 text-yellow-400" />
                  <Icon name="star" className="w-5 h-5 text-yellow-400" />
                  <Icon name="star" className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold">5.0 Rating</p>
                  <p className="text-xs text-gray-500">2,500+ Reviews</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
