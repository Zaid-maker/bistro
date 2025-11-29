import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icon'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen)
  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold font-display">Bistro<span className="text-primary">.</span></div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 items-center">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
            <a href="#gallery" className="hover:text-primary transition-colors">Gallery</a>
            <a href="#offers" className="hover:text-primary transition-colors">Offers</a>
            <a href="#contact" className="px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-600 transition-colors font-medium">Book a Table</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 md:hidden"
            >
              <div className="flex flex-col p-6 gap-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="text-2xl font-bold font-display">Bistro<span className="text-primary">.</span></div>
                  <button
                    onClick={closeMobileMenu}
                    aria-label="Close menu"
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <Icon name="close" className="w-6 h-6" />
                  </button>
                </div>

                <a
                  href="#about"
                  onClick={closeMobileMenu}
                  className="text-lg py-2 hover:text-primary transition-colors border-b border-gray-100"
                >
                  About
                </a>
                <a
                  href="#menu"
                  onClick={closeMobileMenu}
                  className="text-lg py-2 hover:text-primary transition-colors border-b border-gray-100"
                >
                  Menu
                </a>
                <a
                  href="#gallery"
                  onClick={closeMobileMenu}
                  className="text-lg py-2 hover:text-primary transition-colors border-b border-gray-100"
                >
                  Gallery
                </a>
                <a
                  href="#offers"
                  onClick={closeMobileMenu}
                  className="text-lg py-2 hover:text-primary transition-colors border-b border-gray-100"
                >
                  Offers
                </a>
                <a
                  href="#contact"
                  onClick={closeMobileMenu}
                  className="mt-4 px-5 py-3 bg-primary text-white rounded-xl hover:bg-primary-600 transition-colors font-medium text-center"
                >
                  Book a Table
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
