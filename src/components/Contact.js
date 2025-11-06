import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';


const url = 'https://portfolio-cyan-theta-5lezl1rzs8.vercel.app/';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (process.env.REACT_APP_EMAILJS_PUBLIC_KEY) {
      emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!process.env.REACT_APP_EMAILJS_SERVICE_ID || !process.env.REACT_APP_EMAILJS_TEMPLATE_ID || !process.env.REACT_APP_EMAILJS_PUBLIC_KEY) {
      toast.error('Email service not configured. Please contact us directly.');
      return;
    }
    
    setIsLoading(true);
    
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_email: 'kumaaraj11@gmail.com'
    };

    emailjs.send(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      templateParams,
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    ).then(() => {
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    }).catch((error) => {
      console.error('EmailJS Error:', error);
      toast.error(`Failed to send message: ${error.text || error.message || 'Please try again'}`);
    }).finally(() => {
      setIsLoading(false);
    });
  };

  return (
    <section id="contact" className="py-12 sm:py-16 px-4 sm:px-8 max-w-6xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8 sm:mb-12">Contact Us</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
        <div className="lg:col-span-1">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">Get In Touch</h3>
          <div className="space-y-2 text-sm sm:text-base">
            <p className="text-gray-600"><strong>Email:</strong> kumaaraj11@gmail.com</p>
            <p className="text-gray-600"><strong>Phone:</strong> +91 8759158886</p>
            <p className="text-gray-600"><strong>Address:</strong> Jalandhar, Punjab, India</p>
            <p className="text-gray-600"><strong>Hours:</strong> Mon-Fri 9AM-5PM</p>
            <strong>About Founder:</strong><a href={url} className="text-blue-600" target='_blank' rel="noreferrer"> Click Here</a>          
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">Send Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
              required
              disabled={isLoading}
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
              required
              disabled={isLoading}
            />
            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
              required
              disabled={isLoading}
            ></textarea>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {isLoading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
        
        <div className="lg:col-span-1 rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.4567890123456!2d75.5761829!3d31.3260152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5f5e7c8b7c8b%3A0x1234567890abcdef!2sJalandhar%2C%20Punjab%2C%20India!5e0!3m2!1sen!2sin!4v1234567890123"
            className="w-full h-64 sm:h-80 border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Company Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;