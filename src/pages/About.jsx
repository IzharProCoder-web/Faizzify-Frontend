/* eslint-disable no-irregular-whitespace */
import React from "react";
import { FaLeaf, FaAward, FaShippingFast, FaHeadset } from "react-icons/fa";
import { assets } from "../assets/assets";
import SEO from "../component/SEO";

const About = () => {
  return (
    <div className="min-h-screen bg-white mt-12">
      <SEO
        title="About Us - FAIZIFFY Fragrances | Our Story & Mission"
        description="Learn about FAIZIFFY Fragrances - where luxury meets authenticity. Discover our story, mission, and values. From Swat to the world, we bring you premium inspired fragrances at affordable prices."
        keywords="about FAIZIFFY, perfume store story, luxury fragrances, FAIZIFFY mission, perfume company, fragrance brand"
        url="https://faiziffy.com/about-us"
      />
      {/* Hero Section */}
      <section className="bg-[#F5F1E6] py-8 sm:py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-[#7B011E]">
              About Faizffy Store
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-[#2A2A2A] max-w-3xl mx-auto px-4">
              Where luxury meets authenticity. We are passionate about bringing
              you the finest inspired fragrances that captivate your senses and
              tell your unique story.
            </p>
          </div>
        </div>
      </section>

{/* Our Story Section */}
<section className="py-8 sm:py-12 bg-[#F5F1E6] mb-8 sm:mb-10">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-[#7B011E]">
                Our Story
              </h2>
              <p className="text-sm sm:text-base text-[#2A2A2A] mb-3 sm:mb-4">
                Faaiz and Fahad - two friends from Swat, one dream. We've shared
                laughs, dreams, and a bond that's unbreakable. Fahad, the scent
                connoisseur, and Faaiz, the tech wizard, joined forces to solve
                a problem: affordable, genuine perfumes for everyone.
              </p>
              <p className="text-sm sm:text-base text-[#2A2A2A] mb-3 sm:mb-4">
                Inspired by Dubai's fragrance paradise and armed with 4 months
                of intense perfume-making classes, we launched Faiziffy
                Fragrances. No compromises. No guds. Just pocket-friendly,
                long-lasting scents that tell your Swati story.
              </p>
              <p className="text-sm sm:text-base text-[#2A2A2A]">
                From Swat to swat, we're spreading the fragrance magic across
                Pakistan. We're giving our 100% to make Faiziffy a name you
                trust. Join us on this scent journey 💖. Faiziffy Fragrances -
                Smell like you mean it.
              </p>
            </div>
            <div className="flex gap-3 sm:gap-4 order-first md:order-last">
              <div className="flex-1 rounded-lg overflow-hidden">
                <img 
                  src={assets.faizImg} 
                  alt="Faiz" 
                  className="w-full h-64 sm:h-80 object-cover rounded-lg" 
                />
              </div>
              <div className="flex-1 rounded-lg overflow-hidden">
                <img 
                  src={assets.fahadImg} 
                  alt="Fahad" 
                  className="w-full h-64 sm:h-80 object-cover rounded-lg" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Meaning of Faizffy Section */}
      <section className="py-8 sm:py-12 bg-[#F5F1E6]">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="inline-block bg-[#7B011E] text-white px-5 py-2.5 rounded-md text-sm font-semibold tracking-wider mb-6">
                  MEANING OF FAIZFFY
                </span>
              </div>
              <div className="space-y-4 sm:space-y-5">
                <p className="text-sm sm:text-base text-[#2A2A2A] leading-relaxed">
                  Faizffy represents freedom, individuality, and bold expression. The name itself blends the essence of air—light, pure, and boundless—with the ox, a symbol of strength and confidence. Together, they form our philosophy:
                </p>
                <blockquote className="border-l-4 border-[#7B011E] pl-4 sm:pl-6 py-2 italic text-[#7B011E] font-medium text-base sm:text-lg">
                  "Light as Air, Bold as You."
                </blockquote>
                <p className="text-sm sm:text-base text-[#2A2A2A] leading-relaxed">
                  Every fragrance we craft carries this balance — soft yet powerful, effortless yet unforgettable. Faizffy isn't just a name, it's a feeling — a reflection of your personality through scent.
                </p>
              </div>
            </div>
            
            {/* Image */}
            <div className="relative group order-first md:order-last">
              <div className="absolute inset-0  rounded-2xl  transition-transform duration-300"></div>
              <div className="relative rounded-2xl overflow-hidden ">
                <img 
                  src={assets.faizImg1} 
                  alt="Faizffy Fragrances" 
                  className="w-full h-full  "
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where It All Began Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-[#F5F1E6]">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative group order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7B011E]/10 to-transparent rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-300"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={assets.faizImg2} 
                  alt="Where It All Began" 
                  className="w-full h-full  group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            
            {/* Text Content */}
            <div className="space-y-6 order-1 md:order-2">
              <div className="inline-block">
                <span className="inline-block bg-[#7B011E] text-white px-5 py-2.5 rounded-md text-sm font-semibold tracking-wider mb-6">
                  WHERE IT ALL BEGAN
                </span>
              </div>
              <div className="space-y-4 sm:space-y-5">
                <p className="text-sm sm:text-base text-[#2A2A2A] leading-relaxed">
                  The journey of Faizffy Fragrances began with a simple dream — to make luxury perfumes and attars accessible to everyone without ever compromising on quality.
                </p>
                <p className="text-sm sm:text-base text-[#2A2A2A] leading-relaxed">
                  During our visits to malls, we often saw international perfume brands priced far beyond the reach of most people. That's when we decided to bring a change — by offering high-quality, inspired designer fragrances at honest, affordable prices that anyone can enjoy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Values Section */}
      <section className="py-12 sm:py-16 bg-[#F5F1E6]">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#7B011E] mb-3 sm:mb-4">
              Our Values
            </h2>
            <p className="text-sm sm:text-base text-[#2A2A2A] max-w-2xl mx-auto px-4">
              The principles that guide everything we do at Faizffy Store
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#7B011E] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-white text-2xl" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#7B011E] mb-2">
                Quality
              </h3>
              <p className="text-[#2A2A2A]">
                We use only the finest ingredients to create fragrances that
                last longer and smell better.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#7B011E] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaAward className="text-white text-2xl" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#7B011E] mb-2">
                Excellence
              </h3>
              <p className="text-[#2A2A2A]">
                Every product undergoes rigorous testing to ensure it meets our
                high standards.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#7B011E] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShippingFast className="text-white text-2xl" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#7B011E] mb-2">
                Fast Delivery
              </h3>
              <p className="text-[#2A2A2A]">
                Quick and reliable shipping to get your favorite fragrances to
                you as soon as possible.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#7B011E] rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHeadset className="text-white text-2xl" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-[#7B011E] mb-2">
                Support
              </h3>
              <p className="text-[#2A2A2A]">
                Our dedicated team is here to help you find the perfect scent
                and answer any questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 sm:py-16 bg-[#F5F1E6]">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#7B011E] mb-4 sm:mb-6">
                Our Mission
              </h2>
              <p className="text-sm sm:text-base text-[#2A2A2A] mb-3 sm:mb-4">
                To democratize luxury fragrances by creating inspired scents
                that are accessible, high-quality, and environmentally
                conscious. We strive to make every individual feel special and
                confident through the power of scent.
              </p>
              <p className="text-[#2A2A2A]">
                We are committed to sustainable practices and ethical sourcing,
                ensuring that our passion for fragrances doesn't come at the
                cost of our planet or people.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#7B011E] mb-4 sm:mb-6">
                Our Vision
              </h2>
              <p className="text-sm sm:text-base text-[#2A2A2A] mb-3 sm:mb-4">
                To become the most trusted destination for inspired luxury
                fragrances worldwide, known for our uncompromising quality,
                innovative scents, and exceptional customer experience.
              </p>
              <p className="text-sm sm:text-base text-[#2A2A2A]">
                We envision a world where everyone can discover their signature
                scent and express their unique personality through the art of
                perfumery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 bg-[#F5F1E6]">
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 max-w-7xl mx-auto text-center sm:text-left">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-[#7B011E]">
            Ready to Find Your Signature Scent?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#2A2A2A] mb-6 sm:mb-8">
            Explore our collection of inspired fragrances and discover the
            perfect scent that tells your story.
          </p>
          <button
            onClick={() => (window.location.href = "/products")}
            className="bg-[#7B011E] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-[#5A0015] transition-colors duration-200 text-sm sm:text-base"
          >
            Shop Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;