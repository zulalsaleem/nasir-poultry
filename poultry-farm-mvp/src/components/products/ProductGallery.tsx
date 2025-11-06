'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function ProductGallery() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [currentSlide, setCurrentSlide] = useState(0)

  const galleryImages = [
    {
      id: 1,
      src: '/images/Modern Hatchery Units.jpg',
      caption: 'Modern Hatchery Units',
      description: 'State-of-the-art incubation facilities'
    },
    {
      id: 2,
      src: '/images/Climate-Controlled Sheds.jpg',
      caption: 'Climate-Controlled Sheds',
      description: 'Optimal environment for healthy growth'
    },
    {
      id: 3,
      src: '/images/Feed Production Line.jpg',
      caption: 'Feed Production Line',
      description: 'Nutritionally balanced feed manufacturing'
    },
    {
      id: 4,
      src: '/images/feed processing.jpg',
      caption: 'Processing Plant',
      description: 'Hygienic processing and packaging'
    },
    {
      id: 5,
      src: '/images/Packaging Unit.jpg',
      caption: 'Cold Storage Export Line',
      description: 'Temperature-controlled storage facilities'
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [galleryImages.length])

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
            Farm-to-Market Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a visual journey through our production process, from hatchery to export, 
            showcasing our commitment to quality and excellence.
          </p>
        </motion.div>

        {/* Main Gallery Display */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative mb-8"
        >
          <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-xl">
            <Image
              src={galleryImages[currentSlide].src}
              alt={galleryImages[currentSlide].caption}
              fill
              className="object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            
            {/* Caption Overlay */}
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-bold mb-2">{galleryImages[currentSlide].caption}</h3>
              <p className="text-gray-200">{galleryImages[currentSlide].description}</p>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % galleryImages.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Thumbnail Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              className={`relative w-32 h-24 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                currentSlide === index ? 'ring-4 ring-primary-500 scale-105' : 'hover:scale-105'
              }`}
              onClick={() => setCurrentSlide(index)}
            >
              <Image
                src={image.src}
                alt={image.caption}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h4 className="text-white text-xs font-semibold text-center px-1">
                  {image.caption}
                </h4>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dots Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex justify-center mt-8 space-x-2"
        >
          {galleryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-primary-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
