'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function ProductsGrid() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const products = [
    {
      id: 1,
      title: 'Broiler Chickens',
      description: 'Premium quality broiler chickens raised with the highest standards of care and nutrition for optimal growth and taste.',
      image: '/images/boiler hens.jpg',
      features: ['Export Ready', 'Halal Certified', 'Fresh Supply']
    },
    {
      id: 2,
      title: 'Layer Hens',
      description: 'High-producing layer hens for consistent egg production with superior quality and excellent laying performance.',
      image: '/images/layer hen.jpg',
      features: ['High Production', 'Quality Eggs', 'Certified']
    },
    {
      id: 3,
      title: 'Organic Eggs',
      description: 'Farm-fresh organic eggs from free-range hens, rich in nutrients and produced under strict organic standards.',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&q=80',
      features: ['Organic Certified', 'Free Range', 'Nutrient Rich']
    },
    {
      id: 4,
      title: 'Poultry Feed',
      description: 'Nutritionally balanced feed formulations for optimal growth, health, and productivity of your poultry flock.',
      image: '/images/poltary feed.jpg',
      features: ['Premium Quality', 'Tested Formula', 'Nutritional']
    },
    {
      id: 5,
      title: 'Day-Old Chicks',
      description: 'Healthy day-old chicks from our state-of-the-art hatchery, ready for rearing with excellent survival rates.',
      image: '/images/day-old-chicks.jpg.jpg',
      features: ['Healthy Stock', 'High Survival', 'Vaccinated']
    },
    {
      id: 6,
      title: 'Poultry Products',
      description: 'Freshly processed poultry products including whole birds, cuts, and specialty items for retail and food service.',
      image: '/images/poltary products.jpg',
      features: ['Fresh Processed', 'HACCP Certified', 'Export Ready']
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
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4 font-serif">
            Our Premium Poultry Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our comprehensive range of high-quality poultry products, 
            carefully produced and processed to meet international standards.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group hover:transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="bg-primary-600 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1"
                    >
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {product.description}
                </p>
                <button className="w-full btn-primary">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
