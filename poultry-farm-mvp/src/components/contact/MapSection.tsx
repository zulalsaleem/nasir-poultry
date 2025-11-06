'use client'

import { motion } from 'framer-motion'

export default function MapSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-serif text-gray-900">
            Our Global Presence
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Serving partners and clients worldwide with trusted poultry solutions from our headquarters in Quetta, Pakistan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-2xl p-8 shadow-lg"
        >
          {/* Map Container */}
          <div className="relative w-full h-96 rounded-xl overflow-hidden mb-8 shadow-2xl border-4 border-primary-200 bg-gradient-to-br from-primary-50 to-farm-cream group">
            
            {/* Map with Enhanced Visual Frame */}
            <div className="relative w-full h-full rounded-xl overflow-hidden border-2 border-primary-200">
            <iframe
                src="https://www.google.com/maps?q=30.1521149,66.9931335&hl=en&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
            ></iframe>
            </div>
            
            {/* Location Pin Marker Overlay - Animated */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-full pointer-events-none z-20">
              <motion.div
                initial={{ scale: 0, y: 0 }}
                animate={{ scale: 1, y: [0, -10, 0] }}
                transition={{ 
                  scale: { duration: 0.6, delay: 0.5 },
                  y: { repeat: Infinity, duration: 2, ease: "easeInOut" } 
                }}
                className="relative"
              >
                {/* Pulsing Ripple Effect */}
                <motion.div
                  animate={{ scale: [1, 2, 2], opacity: [0.5, 0, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                  className="absolute inset-0 bg-red-500 rounded-full"
                ></motion.div>
                <div className="relative bg-red-600 rounded-full p-2.5 shadow-2xl border-2 border-white">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                {/* Shadow drop */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-8 h-3 bg-black/20 rounded-full blur-sm"></div>
              </motion.div>
            </div>
            
            {/* Map Info Badge */}
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-primary-100 z-10">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Nasir Group</p>
                  <p className="text-xs text-gray-600">Headquarters</p>
                </div>
              </div>
            </div>
            
            {/* Interactive Info Overlay - Shows on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50/80 via-white/80 to-farm-cream/80 backdrop-blur-sm flex items-center justify-center rounded-xl opacity-0 hover:opacity-100 transition-all duration-300 pointer-events-none group-hover:opacity-100">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                className="text-center bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl border-2 border-primary-200 max-w-sm"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                >
                  <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </motion.div>
                <p className="text-gray-900 font-bold text-lg mb-2">Interactive Map</p>
                <p className="text-primary-600 font-semibold text-base mb-3">Nasir Group Headquarters</p>
                <div className="space-y-1 mb-4">
                  <p className="text-gray-700 text-sm">Alnasir office farooqia masjid road</p>
                  <p className="text-gray-700 text-sm">Ghousabad, Quetta</p>
                  <p className="text-gray-500 text-xs mt-2">30°09'07.6"N 66°59'35.3"E</p>
                </div>
              </motion.div>
            </div>
            
            {/* Decorative Corner Elements */}
            <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-primary-200/50 to-transparent rounded-br-full pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-farm-green/30 to-transparent rounded-tl-full pointer-events-none"></div>
          </div>

          {/* Location Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Head Office</h3>
              <p className="text-gray-600 text-sm">
                Alnasir office farooqia masjid road<br />
                Ghousabad,Quetta
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-farm-green/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-farm-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Global Reach</h3>
              <p className="text-gray-600 text-sm">
                Exporting to 25+ countries<br />
                across Asia, Middle East & Africa
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Time Zone</h3>
              <p className="text-gray-600 text-sm">
                Pakistan Standard Time<br />
                (UTC +5:00)
              </p>
            </motion.div>
          </div>

          {/* Directions Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <motion.a
              href="https://www.google.com/maps/place/30°09'07.6%22N+66°59'35.3%22E/@30.1521149,66.9905586,17z/data=!3m1!4b1!4m4!3m3!8m2!3d30.1521149!4d66.9931335?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <span>Get Directions</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Global Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary-50 to-farm-cream rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">25+</div>
              <div className="text-gray-600 font-medium">Countries Served</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-farm-green mb-2">15+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-secondary-600 mb-2">1M+</div>
              <div className="text-gray-600 font-medium">Birds Exported</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-gray-600 font-medium">Customer Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

