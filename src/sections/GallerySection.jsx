import React from 'react'
import { motion } from 'framer-motion'
import { BlobShape2, GeometricPattern } from '../components/VectorDesigns'

export default function GallerySection() {
    const galleryImages = [
        { id: 1, src: '/assets/menu1.jpg', alt: 'Margherita Pizza', span: 'md:col-span-2' },
        { id: 2, src: '/assets/menu2.jpg', alt: 'Spicy Tuna Roll' },
        { id: 3, src: '/assets/menu3.jpg', alt: 'Grilled Salmon' },
        { id: 4, src: '/assets/menu4.jpg', alt: 'Classic Burger' },
        { id: 5, src: '/assets/menu5.jpg', alt: 'Caesar Salad', span: 'md:col-span-2' },
        { id: 6, src: '/assets/hero-food.jpg', alt: 'Gourmet Dish' },
    ]

    return (
        <section id="gallery" className="py-20 bg-gray-50 relative overflow-hidden">
            {/* Decorative Elements */}
            <BlobShape2 className="absolute top-10 left-10 w-80 h-80 text-secondary/5" />
            <GeometricPattern className="absolute bottom-10 right-10 w-64 h-64 text-primary opacity-20" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Food <span className="text-primary">Gallery</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        A visual feast of our most popular and beautifully crafted dishes.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-4">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className={`relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer ${image.span || ''}`}
                        >
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <p className="text-white font-semibold text-lg p-4">{image.alt}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
