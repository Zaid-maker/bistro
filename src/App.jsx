import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import FeaturesSection from './sections/FeaturesSection'
import AboutSection from './sections/AboutSection'
import MenuSection from './sections/MenuSection'
import GallerySection from './sections/GallerySection'
import SpecialOffersSection from './sections/SpecialOffersSection'
import TestimonialsSection from './sections/TestimonialsSection'
import TeamSection from './sections/TeamSection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <SpecialOffersSection />
        <TestimonialsSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
