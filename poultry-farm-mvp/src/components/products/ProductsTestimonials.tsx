'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

export default function ProductsTestimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Al-Rashid',
      company: 'Al-Rashid Trading Co.',
      location: 'Dubai, UAE',
      content: 'Nasir Group has been our trusted partner for poultry exports for over 5 years. Their product quality and reliability are unmatched in the region.',
      rating: 5,
      image: 'https://via.placeholder.com/80x80/0ea5e9/ffffff?text=AR'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      company: 'Global Food Imports',
      location: 'London, UK',
      content: 'The quality of their poultry products and professional service make them our preferred supplier. Highly recommended for international trade.',
      rating: 5,
      image: 'https://via.placeholder.com/80x80/16a34a/ffffff?text=SJ'
    },
    {
      id: 3,
      name: 'Mohammed Hassan',
      company: 'Hassan & Sons Trading',
      location: 'Riyadh, Saudi Arabia',
      content: 'Excellent customer service and consistent quality. Their export process is smooth and efficient, making our business operations seamless.',
      rating: 5,
      image: 'https://via.placeholder.com/80x80/eab308/ffffff?text=MH'
    }
  ]

  // Auto-scroll testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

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
            Trusted by Our Clients Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our valued clients have to say 
            about our products and services.
          </p>
        </motion.div>

        {/* Testimonial Display */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative"
        >
          <div className="bg-gray-50 rounded-lg p-8 md:p-12 min-h-[300px] flex items-center">
            <div className="w-full text-center">
              {/* Client Image */}
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-6"
              >
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full mx-auto object-cover"
                />
              </motion.div>

              {/* Rating */}
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Content */}
              <motion.blockquote
                key={`quote-${currentTestimonial}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl text-gray-700 italic mb-6 max-w-4xl mx-auto"
              >
                "{testimonials[currentTestimonial].content}"
              </motion.blockquote>

              {/* Author */}
              <motion.div
                key={`author-${currentTestimonial}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center"
              >
                <h4 className="font-bold text-gray-900 text-lg mb-1">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-primary-600 font-medium mb-1">
                  {testimonials[currentTestimonial].company}
                </p>
                <p className="text-gray-500">
                  {testimonials[currentTestimonial].location}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentTestimonial === index ? 'bg-primary-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
