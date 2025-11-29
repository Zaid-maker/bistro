import React from 'react'
import { motion } from 'framer-motion'

export default function MenuCard({ item }){
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="bg-white rounded-2xl shadow p-4">
      <div className="h-44 overflow-hidden rounded-xl mb-4">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover"/>
      </div>
      <div>
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-500 text-sm mt-1">{item.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-primary font-bold">${item.price}</span>
          <button className="text-sm px-3 py-1 border rounded-lg">Order</button>
        </div>
      </div>
    </motion.div>
  )
}
