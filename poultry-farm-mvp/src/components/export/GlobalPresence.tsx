'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function GlobalPresence() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const exportRegions = [
    { name: 'Asia', countries: ['Asia'] }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* World Map Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            <Image
              src="https://via.placeholder.com/600x500/16a34a/ffffff?text=Global+Export+Map"
              alt="Global export destinations map"
              width={600}
              height={500}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -top-4 -right-4 bg-primary-600 text-white p-4 rounded-lg shadow-lg">
              <h4 className="text-lg font-bold">50+</h4>
              <p className="text-sm">Countries Served</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-serif">
              Our Global Reach
            </h2>
            
            <div className="space-y-6 text-gray-600 mb-8">
              <p>
                Nasir Group has established itself as a trusted poultry exporter with a 
                strong presence across multiple continents. Our extensive logistics network 
                and strategic partnerships enable us to deliver fresh, high-quality poultry 
                products to customers worldwide.
              </p>
              
              <p>
                With over two decades of experience in international trade, we have built 
                reliable supply chains that ensure timely delivery while maintaining the 
                highest standards of product quality and food safety compliance.
              </p>
              
              <p>
                Our export operations are supported by state-of-the-art cold storage 
                facilities, advanced packaging systems, and comprehensive documentation 
                processes that meet international trade requirements.
              </p>
            </div>

            {/* Export Regions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Export Regions</h3>
              <div className="grid grid-cols-2 gap-4">
                {exportRegions.map((region, index) => (
                  <motion.div
                    key={region.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                    className="bg-gray-50 p-4 rounded-lg"
                  >
                    <h4 className="font-bold text-primary-600 mb-2">{region.name}</h4>
                    <div className="flex flex-wrap gap-1">
                      {region.countries.map((country, countryIndex) => (
                        <span
                          key={countryIndex}
                          className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
