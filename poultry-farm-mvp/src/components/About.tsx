'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    'Trusted Exporter',
    'Certified Farms',
    'Sustainable Practices'
  ]

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Image Gallery with Sequential Animations */}
          <div className="relative">
            {/* Main large image - Control Shed (appears first) */}
            <motion.div 
              className="relative mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Image
                src="/images/control shed.jpg"
                alt="Control shed - Nasir Poultry Group of Company"
                width={600}
                height={400}
                className="rounded-lg shadow-xl w-full"
              />
              <div className="absolute -bottom-4 -right-4 bg-primary-600 text-white p-4 rounded-lg shadow-lg z-10">
                <h3 className="text-xl font-bold">15+</h3>
                <p className="text-xs">Years Experience</p>
              </div>
            </motion.div>
            
            {/* Grid of 2 smaller images (appear after main image) */}
            <div className="grid grid-cols-2 gap-4">
              {/* Hatchery (appears second) */}
              <motion.div 
                className="relative h-48 rounded-lg overflow-hidden shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <Image
                  src="/images/hatchery.jpg"
                  alt="Hatchery facility - Nasir Poultry Group"
                  fill
                  className="object-cover"
                />
              </motion.div>
              
              {/* Shed (appears third) */}
              <motion.div 
                className="relative h-48 rounded-lg overflow-hidden shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <Image
                  src="/images/shed.jpg"
                  alt="Poultry shed - Modern facilities"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-serif">
              Who We Are
            </h2>
            
            <div className="space-y-4 text-gray-600 mb-8">
              <p>
                Nasir poultry Group of Company - Poultry Division is a leading poultry farm and 
                exporter specializing in premium quality broiler chickens, layer hens, and 
                poultry products. With over 15 years of experience in the industry, we have 
                built a reputation for excellence and reliability.
              </p>
              
              <p>
                Our mission is to provide the highest quality poultry products while maintaining 
                sustainable farming practices and ensuring food safety standards. We serve both 
                local and international markets with our certified facilities and professional 
                export capabilities.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 * index, duration: 0.5 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-6 h-6 bg-farm-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link href="/about" className="btn-primary inline-block">
              Learn More About Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
