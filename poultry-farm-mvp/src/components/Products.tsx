'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function Products() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const products = [
    {
      id: 1,
      title: 'Broiler Chickens',
      description: 'Premium quality broiler chickens raised with the highest standards of care and nutrition.',
      image: '/images/boiler hens.jpg',
      badges: ['Export-Ready', 'Halal Certified']
    },
    {
      id: 2,
      title: 'Layer Hens',
      description: 'High-producing layer hens for consistent egg production with superior quality.',
      image: '/images/layer hen.jpg',
      badges: ['Fresh Supply', 'Certified']
    },
    {
      id: 3,
      title: 'Poultry Feed',
      description: 'Nutritionally balanced feed formulations for optimal growth and health.',
      image: '/images/poltary feed.jpg',
      badges: ['Premium Quality', 'Tested']
    },
    {
      id: 4,
      title: 'Hatchery Services',
      description: 'Professional hatchery services with state-of-the-art incubation technology.',
      image: '/images/Hatchery Services.jpeg',
      badges: ['Modern Facility', 'Expert Care']
    }
  ]

  return (
    <section id="products" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
            Our Products & Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of premium poultry products and services, 
            designed to meet the highest international standards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  {product.badges.map((badge, badgeIndex) => (
                    <span
                      key={badgeIndex}
                      className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1"
                    >
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {product.description}
                </p>
                <button className="w-full btn-primary">
                  Request Info
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
