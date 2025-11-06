'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function Chairman() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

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
            Chairman
          </h2>
          <div className="w-16 h-0.5 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Chairman Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-xl max-w-sm mx-auto">
              <div className="relative h-[400px] w-full">
                <Image
                  src="/images/chairman.jpg"
                  alt="Chairman - Nasir Poultry Group"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Badge */}
              <div className="absolute top-4 right-4">
                <span className="bg-primary-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg">
                  Chairman
                </span>
              </div>
            </div>
          </motion.div>

          {/* Chairman Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 font-serif">
                Haji Mirza Muhammad Khan
              </h3>
              <p className="text-lg text-primary-600 font-semibold mb-4">
                Chairman of Nasir Poultry Group of Company
              </p>
            </div>

            <div className="space-y-3 text-gray-700 leading-relaxed">
              <p className="text-base">
                As Chairman of Nasir Poultry Group of Company, Haji Mirza Muhammad Khan brings exceptional 
                leadership and strategic vision to the organization. With extensive experience 
                in business development and corporate governance, he has been instrumental 
                in shaping the company's direction and ensuring sustainable growth.
              </p>
              
              <p>
                Under his guidance, Nasir Poultry Group has established itself as a trusted 
                name in the global poultry industry. His commitment to excellence, integrity, 
                and innovation has been the cornerstone of the company's success across 
                international markets.
              </p>
              
              <p>
                With a focus on sustainable business practices and strategic partnerships, 
                the Chairman continues to lead the organization toward new horizons, 
                maintaining the highest standards of quality and customer satisfaction.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

