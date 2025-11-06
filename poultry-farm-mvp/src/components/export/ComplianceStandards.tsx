'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function ComplianceStandards() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const complianceFeatures = [
    {
      title: 'Halal Certified',
      description: 'Full compliance with Islamic dietary requirements',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'ISO 22000',
      description: 'International food safety management system',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Export-Grade Feed',
      description: 'Premium feed formulations for international markets',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
              src="https://via.placeholder.com/600x500/0ea5e9/ffffff?text=Quality+Certification+%26+Inspection"
              alt="Quality certification and inspection team"
              width={600}
              height={500}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-farm-green text-white p-4 rounded-lg shadow-lg">
              <h4 className="text-lg font-bold">100%</h4>
              <p className="text-sm">Compliance Rate</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-serif">
              Meeting International Standards
            </h2>
            
            <div className="space-y-6 text-gray-600 mb-8">
              <p>
                At Nasir Group, we maintain the highest standards of quality control and 
                compliance with international food safety regulations. Our comprehensive 
                quality management system ensures that every product meets or exceeds 
                global export requirements.
              </p>
              
              <p>
                Our facilities are regularly audited by international certification bodies, 
                and we maintain strict biosecurity protocols to prevent contamination and 
                ensure product integrity throughout the supply chain.
              </p>
              
              <p>
                We work closely with veterinary experts and food safety specialists to 
                implement best practices in animal welfare, feed quality, and processing 
                standards that meet the diverse requirements of our global customer base.
              </p>
            </div>

            {/* Compliance Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="space-y-4"
            >
              {complianceFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center space-x-4"
                >
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1, duration: 0.6 }}
              className="mt-8"
            >
              <button className="btn-primary">
                View Our Certifications
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
