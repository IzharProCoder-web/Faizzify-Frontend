import React, { useState } from "react";
import SEO from "../component/SEO";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "Do you have any outlet?",
      answer:
        "No It Just an online store, But we are planning to open an outlet in future.",
    },
    {
      question: "Are these original?",
      answer:
        "Yes, we guarantee 100% authenticity of all our products. We source directly from authorized manufacturers and distributors.",
    },
    {
      question: "Are you selling the real products?",
      answer:
        "Absolutely! We only deal in genuine products and provide authenticity guarantee with all our items.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We offer a 15-day hassle-free return policy. Products must be unused and in original packaging with all tags intact.",
    },
    {
      question: "Why would we buy from you and not from others?",
      answer:
        "We offer authentic products, competitive prices, excellent customer service, and a hassle-free return policy.",
    },
    {
      question: "How long does it last?",
      answer:
        "The longevity varies by product, but most of our fragrances last 8-12 hours on average. Premium attars can last even longer.",
    },
    {
      question: "Is Shipping free?",
      answer:
        "The Shipping fees Depends on the order amount and location. We offer free shipping on orders over a certain value.",
    },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">
      <SEO
        title="Frequently Asked Questions (FAQ) | FAIZIFFY"
        description="Find answers to common questions about FAIZIFFY perfumes, shipping, returns, authenticity, and more. Get all the information you need about our premium fragrances."
        keywords="FAIZIFFY FAQ, perfume questions, fragrance help, shipping info, return policy, perfume authenticity"
        url="https://faiziffy.com/faq"
      />
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2">FAQ</h1>
      <h2 className="text-base sm:text-lg md:text-xl text-gray-600 text-center mb-6 sm:mb-8">
        FREQUENTLY ASKED QUESTIONS
      </h2>

      <div className="space-y-2 sm:space-y-4">
        {faqData.map((item, index) => (
          <div key={index} className="border-b border-gray-200">
            <button
              className="w-full flex justify-between items-center py-3 sm:py-4 px-3 sm:px-4 hover:bg-gray-50 transition-colors duration-200 text-left"
              onClick={() => toggleAccordion(index)}
            >
              <span className="text-sm sm:text-base md:text-lg font-medium pr-4">
                {item.question}
              </span>
              <span className="text-xl sm:text-2xl font-light flex-shrink-0">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                activeIndex === index ? "max-h-96" : "max-h-0"
              }`}
            >
              <p className="p-3 sm:p-4 bg-gray-50 text-gray-600 text-sm sm:text-base">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
