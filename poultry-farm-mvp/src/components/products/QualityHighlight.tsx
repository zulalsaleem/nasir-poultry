'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function QualityHighlight() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const qualityFeatures = [
    {
      title: 'ISO Certified',
      description: 'International quality management standards',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Global Standards',
      description: 'Meeting international export requirements',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Veterinary Supervision',
      description: 'Expert veterinary care and monitoring',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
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
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            <Image
              src="/images/np chicks.jpg"
              alt="NP Chicks (Nasir Poultry)"
              width={600}
              height={500}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -top-4 -left-4 bg-primary-600 text-white p-4 rounded-lg shadow-lg">
              <h4 className="text-lg font-bold">100%</h4>
              <p className="text-sm">Quality Assured</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-serif">
              NP Chicks (Nasir Poultry)
            </h2>
            
            <div className="space-y-6 text-gray-600 mb-8">
              <p>
                NP Chicks is the proud export division of Nasir Poultry Group, representing our commitment to delivering premium-quality chicks to customers across the globe.
              </p>
              
              <p>
                Under the NP Chicks brand, we specialize in the export of healthy, well-bred chicks that meet the highest international quality and biosecurity standards.
              </p>
              
              <p>
                Our chicks are carefully nurtured in state-of-the-art hatcheries using advanced breeding techniques and strict hygiene protocols to ensure optimal growth, health, and productivity.
              </p>
              
              <p>
                Over the years, NP Chicks has earned a strong reputation for reliability, consistency, and excellence, enabling us to build long-term partnerships in various international markets.
              </p>
              
              <p>
                With a focus on innovation, animal welfare, and customer satisfaction, NP Chicks continues to expand its global presence—serving as a trusted name in poultry exports and upholding the legacy of Nasir Poultry Group worldwide.
              </p>
            </div>

            {/* Quality Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="space-y-4"
            >
              {qualityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 bg-farm-green rounded-full flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
