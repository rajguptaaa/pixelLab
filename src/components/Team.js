import React from 'react';
import { motion } from 'framer-motion';
import krishma from '../assets/Team/krishma.jpeg'
import raj from '../assets/Team/raj.jpeg'
import sid from '../assets/Team/sid.jpeg'
import manya from '../assets/Team/manya.jpeg'
import adarsh from '../assets/Team/adarsh.jpeg'
import simran from '../assets/Team/simran.jpeg'

const teamMembers = [
  {
    image: raj,
    name: 'Raj Gupta | Founder',
    role: 'Backend Specialist',
    experience: '1+ years'
  },
  {
    image: manya,
    name: 'Manya Gupta | Co-Founder',
    role: 'Frontend Engineer',
    experience: '1+ years'
  },
  {
    image: simran,
    name: 'Simran',
    role: 'UI/UX Design Specialist',
    experience: '1+ years'
  },
  {
    image: adarsh,
    name: 'Adarsh Verma',
    role: 'Business Stratigies',
    experience: '1+ years'
  },
  {
    image: krishma,
    name: 'Krishma Sharma | CMO',
    role: 'Social Media Marketing',
    experience: '1+ years'
  },
  {
    image: sid,
    name: 'Sidhant Dubey',
    role: 'php Developer',
    experience: '1+ years'
  }
];

const Team = () => {
  return (
    <section id="team" className="bg-gray-50 py-12 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12"
        >
          Our Team
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {teamMembers.map((member, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.05 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-200"></div>
                )}
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800">{member.name}</h3>
              <div className="text-indigo-600 font-medium mb-2 text-sm sm:text-base">{member.role}</div>
              <div className="text-gray-600 text-xs sm:text-sm">{member.experience}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;