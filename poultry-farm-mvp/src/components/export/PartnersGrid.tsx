'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function PartnersGrid() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const partners = [
    { name: 'Global Food Imports', logo: 'https://via.placeholder.com/150x80/0ea5e9/ffffff?text=GFI' },
    { name: 'Al-Rashid Trading', logo: 'https://via.placeholder.com/150x80/16a34a/ffffff?text=ART' },
    { name: 'Hassan & Sons', logo: 'https://via.placeholder.com/150x80/eab308/ffffff?text=H%26S' },
    { name: 'International Poultry Co.', logo: 'https://via.placeholder.com/150x80/8b5cf6/ffffff?text=IPC' },
    { name: 'Middle East Foods', logo: 'https://via.placeholder.com/150x80/f59e0b/ffffff?text=MEF' },
    { name: 'Global Logistics Ltd.', logo: 'https://via.placeholder.com/150x80/ef4444/ffffff?text=GLL' },
    { name: 'Premium Exports', logo: 'https://via.placeholder.com/150x80/10b981/ffffff?text=PE' },
    { name: 'World Trade Group', logo: 'https://via.placeholder.com/150x80/6366f1/ffffff?text=WTG' }
  ]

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
            Trusted by Global Partners
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are proud to work with leading companies worldwide who trust us 
            for their poultry supply needs and export requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              className="group"
            >
              <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 group-hover:transform group-hover:scale-105">
                <div className="aspect-w-3 aspect-h-2 mb-4">
                  <div className="w-full h-20 flex items-center justify-center bg-gray-100 rounded-lg group-hover:bg-gray-50 transition-colors duration-300">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-16 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-900 text-center group-hover:text-primary-600 transition-colors duration-300">
                  {partner.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '200+', label: 'Global Partners' },
            { number: '50+', label: 'Countries Served' },
            { number: '99%', label: 'Customer Satisfaction' },
            { number: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
