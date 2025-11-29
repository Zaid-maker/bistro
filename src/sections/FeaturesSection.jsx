import React from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import { BlobShape1, DotsPattern } from '../components/VectorDesigns'

export default function FeaturesSection() {
    const features = [
        {
            icon: 'chef',
            title: 'Expert Chefs',
            description: 'Our talented chefs bring years of culinary expertise to every dish.'
        },
        {
            icon: 'fire',
            title: 'Fresh Ingredients',
            description: 'We source the finest local and organic ingredients daily.'
        },
        {
            icon: 'heart',
            title: 'Made with Love',
            description: 'Every meal is prepared with passion and attention to detail.'
        },
        {
            icon: 'award',
            title: 'Award Winning',
            description: 'Recognized for excellence in taste, service, and ambiance.'
        },
        {
            icon: 'clock',
            title: 'Fast Service',
            description: 'Quick preparation without compromising on quality.'
        },
        {
            icon: 'sparkles',
            title: 'Unique Flavors',
            description: 'Experience innovative dishes that blend tradition with creativity.'
        }
    ]

    return (
        <section id="features" className="py-20 bg-white relative overflow-hidden">
            {/* Decorative Elements */}
            <BlobShape1 className="absolute top-20 right-0 w-96 h-96 text-primary/5" />
            <DotsPattern className="absolute bottom-20 left-10 w-32 h-32 text-secondary" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Why Choose <span className="text-primary">Bistro</span>?
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        We're committed to providing an exceptional dining experience with quality food and outstanding service.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-gray-50 p-6 rounded-2xl hover:shadow-lg transition-all group"
                        >
                            <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                <Icon name={feature.icon} className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-600">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
