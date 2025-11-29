import React from 'react'
import { motion } from 'framer-motion'
import Icon from '../components/Icon'
import { WaveTop, WaveBottom } from '../components/VectorDesigns'

export default function SpecialOffersSection() {
    const offers = [
        {
            title: 'Happy Hour',
            discount: '30% OFF',
            description: 'All appetizers and drinks',
            time: 'Mon-Fri, 4PM - 6PM',
            color: 'bg-gradient-to-br from-orange-400 to-primary'
        },
        {
            title: 'Weekend Brunch',
            discount: '20% OFF',
            description: 'Special brunch menu',
            time: 'Sat-Sun, 10AM - 2PM',
            color: 'bg-gradient-to-br from-yellow-400 to-orange-500'
        },
        {
            title: 'Family Feast',
            discount: 'Buy 3 Get 1',
            description: 'Main courses for families',
            time: 'Every Sunday',
            color: 'bg-gradient-to-br from-primary to-red-500'
        }
    ]

    return (
        <section id="offers" className="py-20 bg-gradient-to-b from-primary/5 to-white relative overflow-hidden">
            {/* Decorative Waves */}
            <WaveTop className="absolute top-0 left-0 w-full h-20 text-white -mt-1" />
            <WaveBottom className="absolute bottom-0 left-0 w-full h-20 text-white" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                        <Icon name="sparkles" className="w-4 h-4" />
                        <span>Limited Time Offers</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Special <span className="text-primary">Deals</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Don't miss out on our exclusive offers and seasonal promotions!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="relative"
                        >
                            <div className={`${offer.color} p-8 rounded-2xl text-white shadow-xl relative overflow-hidden`}>
                                {/* Decorative circle */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full"></div>

                                <div className="relative z-10">
                                    <div className="text-5xl font-bold mb-2">{offer.discount}</div>
                                    <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                                    <p className="text-white/90 mb-4">{offer.description}</p>
                                    <div className="flex items-center gap-2 text-sm text-white/80">
                                        <Icon name="clock" className="w-4 h-4" />
                                        <span>{offer.time}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-12"
                >
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary-600 transition-all hover:shadow-lg font-medium text-lg"
                    >
                        <span>Reserve Your Table Now</span>
                        <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
