import React from 'react';
import { motion } from 'framer-motion';
import imagify from '../assets/Projects/imagify.png'
import interview from '../assets/Projects/interview.png'

const projects = [
  {
    image: imagify,
    title: 'AI test to image generator',
    description: `• Built a full-stack SaaS platform that converts text prompts into AI-generated images using the ClipDrop API.
                  • Executed user authentication with JWT, session management, and credit-based usage tracking for secure access.
                  • Integrated Razorpay Payment Gateway to enable purchasing additional credits.
                  • Integrated RESTful APIs with MongoDB database for efficient data handling.
                  • Cloud-based SaaS application deployment, Deployed on Netlify, ensuring seamless access and uptime.
                `
  },
  {
    image: interview,
    title: 'AI Interviewer',
    description: `
      ▪ Built a full-stack interview simulation platform using Next.js for the frontend and Firebase for backend services, 
enabling real-time AI-powered voice interactions. 
▪ Integrated Vapi SDK with Deepgram for speech-to-text, 11Labs for voice synthesis, Google Gemini 2.0 Flash for 
feedback analytics, and OpenAI GPT for real-time conversational AI, enabling dynamic, AI-powered mock interviews. 
▪ Designed an AI-driven analytics engine using Gemini APIs + Firestore to assess communication, technical knowledge, 
problem-solving, cultural fit, and clarity, generating detailed feedback reports with downloadable summaries.
    `
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-12 sm:py-16 px-4 sm:px-8 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12"
      >
        Our Projects
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index} 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
          >
            <div className="w-full h-40 sm:h-48 bg-gray-200 overflow-hidden">
              {project.image ? (
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-200"></div>
              )}
            </div>
            <div className="p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold mb-2 text-gray-800">{project.title}</h3>
              <p className="text-gray-600 text-xs sm:text-sm">{project.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;