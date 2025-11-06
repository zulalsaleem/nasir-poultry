'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { useState } from 'react'

export default function QualityAssurance() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false)


  return (
    <section className="section-padding bg-gray-50">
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
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
              alt="Quality assurance and inspection"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -top-4 -left-4 bg-farm-green text-white p-4 rounded-lg shadow-lg">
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
              Quality Assurance & Certifications
            </h2>
            
            <div className="space-y-6 text-gray-600 mb-8">
              <p>
                At Nasir poultry Group of Company, quality is not just a goal—it's our foundation. We maintain the 
                highest standards of food safety and quality control throughout every stage of 
                our operations, from breeding to packaging.
              </p>
              
              <p>
                Our comprehensive quality management system includes regular inspections, 
                rigorous testing protocols, and continuous monitoring of our facilities. 
                We work with certified laboratories to ensure that our products meet or 
                exceed international food safety standards.
              </p>
              
              <p>
                Our feed formulations are carefully balanced by nutritionists to ensure 
                optimal growth and health, while our processing facilities maintain 
                strict hygiene standards and temperature controls to preserve product 
                freshness and safety.
              </p>
            </div>

            {/* Certificate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Certificate</h3>
              <motion.button
                onClick={() => setIsCertificateModalOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white p-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-2 border-primary-200 hover:border-primary-400 text-left inline-block"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">View Certificate</p>
                    <p className="text-xs text-gray-600">Click to view</p>
                  </div>
                  <div className="ml-auto">
                    <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Certificate Modal */}
      {isCertificateModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
          onClick={() => setIsCertificateModalOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsCertificateModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
              aria-label="Close certificate"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Certificate Image */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Certificate</h3>
              <div className="relative w-full">
                <Image
                  src="/images/certificate.jpg"
                  alt="Company Certificate"
                  width={800}
                  height={600}
                  className="rounded-lg w-full h-auto"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
