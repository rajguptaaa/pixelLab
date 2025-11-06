import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: '💻',
    title: 'Web Development',
    description: 'Full-stack web applications using modern technologies'
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Cross-platform mobile applications for iOS and Android'
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    description: 'User-centered design solutions for digital products'
  },
  {
    icon: '📈',
    title: 'Business Consultancy',
    description: 'Personalised Business Strategies'
  },
  {
    icon: '🌐',
    title: 'Social Media Marketing',
    description: 'Personalised Growth Strategies'
  },
  {
    icon: '📊',
    title: 'Technical Analyst',
    description: 'Data Driven Research'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-12 sm:py-16 px-4 sm:px-8 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-4"
      >
        Our Services
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-center text-gray-600 mb-8 sm:mb-12 text-base sm:text-lg"
      >
        Professional freelancing solutions for your business needs
      </motion.p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {services.map((service, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.05 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-6 sm:p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
          >
            <div className="text-4xl sm:text-5xl mb-4">{service.icon}</div>
            <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">{service.title}</h3>
            <p className="text-gray-600 text-sm sm:text-base">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;