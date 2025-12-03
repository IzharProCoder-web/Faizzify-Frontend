// ContactUS.jsx
import React, { useState } from 'react';
import SEO from "../component/SEO";

const ContactUS = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">
      <SEO
        title="Contact Us - Get in Touch | FAIZIFFY"
        description="Contact FAIZIFFY for any questions, support, or inquiries about our premium perfumes and fragrances. We're here to help you find your perfect scent."
        keywords="contact FAIZIFFY, customer support, perfume inquiries, fragrance help, FAIZIFFY support"
        url="https://faiziffy.com/contact"
      />
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8">CONTACT US</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label 
            htmlFor="name" 
            className="block text-base sm:text-lg font-medium text-gray-700 mb-2"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
          />
        </div>

        <div>
          <label 
            htmlFor="email" 
            className="block text-base sm:text-lg font-medium text-gray-700 mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E]"
          />
        </div>

        <div>
          <label 
            htmlFor="message" 
            className="block text-base sm:text-lg font-medium text-gray-700 mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="6"
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7B011E] focus:border-[#7B011E] resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-[#7B011E] text-white text-sm sm:text-base font-medium rounded-full hover:bg-[#5A0015] transition-colors duration-200"
        >
          Send
        </button>

        <p className="text-xs sm:text-sm text-gray-500 text-center mt-4">
          This site is protected by reCaptcha and the reCaptcha Privacy Policy and Terms of Service apply.
        </p>
      </form>
    </div>
  );
};

export default ContactUS;