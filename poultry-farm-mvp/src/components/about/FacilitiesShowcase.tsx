'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState } from 'react'

export default function FacilitiesShowcase() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [activeImage, setActiveImage] = useState(0)

  const facilities = [
    {
      id: 1,
      title: 'Modern Poultry Sheds',
      description: 'Climate-controlled housing with advanced ventilation systems',
      image: '/images/control shed.jpg',
      features: ['Climate Control', 'Ventilation', 'Automated Feeding']
    },
    {
      id: 2,
      title: 'Feed Mill Facility',
      description: 'State-of-the-art feed production with quality control',
      image: '/images/Feed Mill.jpg',
      features: ['Quality Control', 'Nutritional Balance', 'Fresh Production']
    },
    {
      id: 3,
      title: 'Processing Plant',
      description: 'Hygienic processing with cold storage capabilities',
      image: '/images/feed processing.jpg',
      features: ['HACCP Certified', 'Cold Storage', 'Quality Inspection']
    },
    {
      id: 4,
      title: 'Packaging Unit',
      description: 'Modern packaging with export-ready standards',
      image: '/images/Packaging Unit.jpg',
      features: ['Export Ready', 'Quality Packaging', 'Cold Chain']
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
            Our Modern Facilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our state-of-the-art facilities designed to ensure the highest standards 
            of quality, safety, and efficiency in every aspect of our operations.
          </p>
        </motion.div>

        {/* Main Image Display */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8"
        >
          <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
            <Image
              src={facilities[activeImage].image}
              alt={facilities[activeImage].title}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">{facilities[activeImage].title}</h3>
              <p className="text-gray-200 mb-3">{facilities[activeImage].description}</p>
              <div className="flex flex-wrap gap-2">
                {facilities[activeImage].features.map((feature, index) => (
                  <span
                    key={index}
                    className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Thumbnail Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              className={`relative h-32 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                activeImage === index ? 'ring-4 ring-primary-500 scale-105' : 'hover:scale-105'
              }`}
              onClick={() => setActiveImage(index)}
            >
              <Image
                src={facility.image}
                alt={facility.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h4 className="text-white text-sm font-semibold text-center px-2">
                  {facility.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Facility Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '50,000+', label: 'Birds Capacity' },
            { number: '24/7', label: 'Monitoring' },
            { number: '100%', label: 'Quality Control' },
            { number: 'ISO', label: 'Certified' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
