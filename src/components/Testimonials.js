import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  "Excellent work quality and timely delivery!",
  "Professional service and great communication throughout the project.",
  "Outstanding results that exceeded our expectations. Will work with them again."
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12"
        >
          Client Testimonials
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white p-6 sm:p-8 rounded-xl shadow-lg italic text-gray-600 text-sm sm:text-base hover:shadow-xl transition-shadow duration-300 ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              "{testimonial}"
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;