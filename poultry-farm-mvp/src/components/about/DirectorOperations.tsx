'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function DirectorOperations() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 font-serif">
            Director Operations
          </h2>
          <div className="w-16 h-0.5 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Director Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl max-w-sm mx-auto">
              <div className="relative h-[400px] w-full">
                <Image
                  src="/images/directoroperation.jpg"
                  alt="Director Operations - Nasir Poultry Group"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-farm-green text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
                  Director Operations
                </span>
              </div>
            </div>
          </motion.div>

          {/* Director Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-4 order-1 lg:order-2"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 font-serif">
                Kamran Khan
              </h3>
              <p className="text-lg text-farm-green font-semibold mb-4">
                Director of Operations - Nasir Poultry Group of Company
              </p>
            </div>

            <div className="space-y-3 text-gray-700 leading-relaxed">
              <p className="text-base">
                As Director of Operations at Nasir Poultry Group of Company, Kamran Khan 
                oversees all operational activities and ensures seamless execution of business 
                processes. With extensive experience in supply chain management, quality control, 
                and process optimization, he has been instrumental in streamlining operations 
                and enhancing efficiency across all facilities.
              </p>
              
              <p>
                Under his leadership, the company has achieved significant improvements in 
                production capacity, quality standards, and operational excellence. His 
                commitment to continuous improvement and innovation has driven the 
                implementation of modern operational systems and best practices.
              </p>
              
              <p>
                Kamran Khan's expertise in managing day-to-day operations, coordinating 
                between departments, and ensuring optimal resource utilization has been 
                crucial to the company's success. His hands-on approach and dedication to 
                operational excellence ensure that all processes run smoothly and efficiently.
              </p>
            </div>

            {/* Key Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-6 bg-gradient-to-br from-farm-green/10 to-primary-50 rounded-lg p-4 shadow-lg"
            >
              <h4 className="text-lg font-bold text-gray-900 mb-3">Key Responsibilities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-farm-green mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">Operations Management</div>
                    <div className="text-xs text-gray-600">Overseeing daily operations</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-farm-green mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">Quality Assurance</div>
                    <div className="text-xs text-gray-600">Ensuring quality standards</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-farm-green mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">Process Optimization</div>
                    <div className="text-xs text-gray-600">Improving efficiency</div>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-farm-green mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">Team Coordination</div>
                    <div className="text-xs text-gray-600">Managing operations team</div>
                  </div>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

