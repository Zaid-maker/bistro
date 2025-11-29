import React from 'react'
import { motion } from 'framer-motion'
import { DotsPattern, CurvedLine } from '../components/VectorDesigns'

export default function TeamSection() {
    const team = [
        {
            name: 'Chef Marco Rossi',
            role: 'Head Chef',
            image: '/assets/chef.jpg',
            bio: '20+ years of culinary excellence'
        },
        {
            name: 'Sarah Chen',
            role: 'Pastry Chef',
            image: '/assets/chef.jpg',
            bio: 'Award-winning dessert specialist'
        },
        {
            name: 'James Wilson',
            role: 'Sous Chef',
            image: '/assets/chef.jpg',
            bio: 'Master of modern cuisine'
        },
        {
            name: 'Maria Garcia',
            role: 'Restaurant Manager',
            image: '/assets/chef.jpg',
            bio: 'Ensuring exceptional service'
        }
    ]

    return (
        <section id="team" className="py-20 bg-white relative overflow-hidden">
            {/* Decorative Elements */}
            <CurvedLine className="absolute top-0 left-0 w-full h-24 text-primary" />
            <DotsPattern className="absolute bottom-20 right-10 w-32 h-32 text-secondary" />

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
                        Meet Our <span className="text-primary">Team</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Passionate professionals dedicated to creating unforgettable dining experiences.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group"
                        >
                            <div className="relative overflow-hidden rounded-2xl mb-4">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                            <p className="text-primary font-medium mb-2">{member.role}</p>
                            <p className="text-gray-600 text-sm">{member.bio}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
