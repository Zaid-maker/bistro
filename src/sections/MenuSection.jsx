import React from 'react'
import SectionTitle from '../components/SectionTitle'
import MenuCard from '../components/MenuCard'
import menu from '../data/menu'
import { WaveBottom, BlobShape1 } from '../components/VectorDesigns'

export default function MenuSection() {
  return (
    <section id="menu" className="py-16 bg-gray-50 relative overflow-hidden">
      {/* Decorative Wave at Bottom */}
      <WaveBottom className="absolute bottom-0 left-0 w-full h-16 text-white" />

      {/* Decorative Blob */}
      <BlobShape1 className="absolute top-10 left-10 w-72 h-72 text-primary/5" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionTitle title="Menu Highlights" subtitle="Popular dishes loved by our guests" />
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {menu.map(item => <MenuCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  )
}
