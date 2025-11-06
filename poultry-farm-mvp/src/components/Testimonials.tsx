'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Al-Rashid',
      company: 'Al-Rashid Trading Co.',
      location: 'Dubai, UAE',
      content: 'Nasir poultry Group of Company has been our trusted partner for poultry exports for over 5 years. Their quality and reliability are unmatched.',
      rating: 5
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      company: 'Global Food Imports',
      location: 'London, UK',
      content: 'The quality of their products and professional service make them our preferred supplier. Highly recommended for international trade.',
      rating: 5
    },
    {
      id: 3,
      name: 'Mohammed Hassan',
      company: 'Hassan & Sons Trading',
      location: 'Riyadh, Saudi Arabia',
      content: 'Excellent customer service and consistent quality. Their export process is smooth and efficient.',
      rating: 5
    }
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
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our valued clients have to say 
            about our products and services.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-gray-600 mb-6 italic">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="text-center">
                <h4 className="font-bold text-gray-900 mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-primary-600 font-medium mb-1">
                  {testimonial.company}
                </p>
                <p className="text-gray-500 text-sm">
                  {testimonial.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
