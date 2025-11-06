'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function ExportGallery() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [currentSlide, setCurrentSlide] = useState(0)

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      caption: 'Modern Packaging Units',
      description: 'State-of-the-art packaging facilities for export'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
      caption: 'Export Trucks & Containers',
      description: 'Specialized transport for international delivery'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=800&q=80',
      caption: 'Shipment Loading Docks',
      description: 'Efficient loading and dispatch operations'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
      caption: 'Quality Control Lab',
      description: 'Rigorous testing and inspection processes'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
      caption: 'Export Documentation',
      description: 'Comprehensive trade documentation and compliance'
    }
  ]

  // Ensure currentSlide is within bounds
  useEffect(() => {
    if (currentSlide >= galleryImages.length) {
      setCurrentSlide(0)
    }
  }, [currentSlide, galleryImages.length])

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [galleryImages.length])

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
            From Farm to Destination
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a visual journey through our export logistics chain, showcasing 
            our commitment to quality and efficiency in every step.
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
            {galleryImages[currentSlide] && (
              <>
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
              </>
            )}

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
