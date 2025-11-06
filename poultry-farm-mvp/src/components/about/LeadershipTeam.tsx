'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export default function LeadershipTeam() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const leadershipTeam = [
    {
      name: 'Arsalan Khan',
      role: 'Team Member',
      image: '/images/Arsalan khan.jpg',
      bio: 'Arsalan Khan is a valuable member of the Nasir Poultry Group leadership team, contributing expertise and dedication to the organization\'s continued success in the poultry industry.',
      achievements: ['Professional Excellence', 'Team Leadership', 'Industry Expertise']
    },
    {
      name: 'Habib ur Rehman',
      role: 'Team Member',
      image: '/images/Habib ur rehman.jpg',
      bio: 'Habib ur Rehman brings extensive knowledge and commitment to the Nasir Poultry Group, playing a key role in advancing the company\'s mission and operational excellence.',
      achievements: ['Strategic Contributor', 'Business Development', 'Operational Excellence']
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-serif">
            Our Leadership Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the experienced professionals leading Nasir Poultry Group to excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {leadershipTeam.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {/* Member Image */}
              <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-primary-100 to-primary-200">
                <Image
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                
                {/* Role Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-primary-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                    {member.role.split(' ')[0]}
                  </span>
                </div>
              </div>

              {/* Member Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-semibold mb-4 text-sm">
                  {member.role}
                </p>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {member.bio}
                </p>

                {/* Achievements */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {member.achievements.map((achievement, idx) => (
                    <span
                      key={idx}
                      className="bg-primary-50 text-primary-700 text-xs px-2 py-1 rounded-full"
                    >
                      {achievement}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              United in Excellence
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Our leadership team brings together decades of combined experience in poultry farming, 
              international trade, quality assurance, and business management. Together, we are 
              committed to maintaining the highest standards of quality, sustainability, and customer 
              satisfaction. Our shared vision drives us to continuously innovate and excel in every 
              aspect of our operations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

