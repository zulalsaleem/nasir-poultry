'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function CompanyStory() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const ceoImages = [
    {
      src: "/images/2.png", 
      alt: "CEO - Nasir Poultry Group"
    },
    {
      src: "/images/1.png",
      alt: "CEO - Nasir Poultry Group"
    },
    {
      src: "/images/4.jpg",
      alt: "CEO - Nasir Poultry Group"
    }
  ]

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % ceoImages.length)
    }, 4000) // Change image every 4 seconds

    return () => clearInterval(interval)
  }, [ceoImages.length])

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-farm-cream">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 font-serif">
            CEO
          </h2>
          <div className="w-16 h-0.5 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* CEO Images Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl max-w-sm mx-auto">
              <div className="relative h-[400px] w-full">
                {ceoImages.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{
                      opacity: index === currentImageIndex ? 1 : 0,
                      x: index === currentImageIndex ? 0 : 50,
                      display: index === currentImageIndex ? 'block' : 'none'
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </motion.div>
                ))}
              </div>
              
              {/* Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-primary-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
                  CEO
                </span>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={() => setCurrentImageIndex((prev) => (prev - 1 + ceoImages.length) % ceoImages.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                aria-label="Previous image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={() => setCurrentImageIndex((prev) => (prev + 1) % ceoImages.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 text-gray-800 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
                aria-label="Next image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                {ceoImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex 
                        ? 'bg-white w-6' 
                        : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* CEO Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 font-serif">
                Dr Atiq ur Rehman
              </h3>
              <p className="text-lg text-primary-600 font-semibold mb-4">
                Chief Executive Officer - Nasir Poultry Group of Company
              </p>
            </div>

            <div className="space-y-3 text-gray-700 leading-relaxed">
              <p className="text-base">
                At the helm of Nasir Poultry Group of Company stands our visionary CEO, Dr Atiq ur Rehman, whose 
                leadership has transformed our organization into a global poultry industry leader. 
                With over two decades of experience in agricultural innovation and business 
                development, our CEO has steered the company through remarkable growth while 
                maintaining our core values of quality, integrity, and sustainability.
              </p>
              
              <p>
                Under his guidance, we have expanded our operations across multiple continents, 
                established strategic partnerships with leading food companies worldwide, and 
                implemented cutting-edge technologies that set new standards in poultry production. 
                His vision for the future focuses on sustainable farming practices, technological 
                innovation, and creating lasting value for our customers and communities.
              </p>
              
              <p>
                Our CEO's mission is clear: to provide the world with the highest quality poultry 
                products while maintaining the highest standards of animal welfare, environmental 
                responsibility, and business ethics. This commitment has made Nasir Poultry Group 
                a trusted name in the global poultry industry.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
