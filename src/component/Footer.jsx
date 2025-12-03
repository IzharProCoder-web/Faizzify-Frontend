import React from "react";
import { assets, footerLinks } from "../assets/assets";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa"; // Updated import

const Footer = () => {
  return (
    <footer className="px-6 sm:px-8 md:px-16 lg:px-24 xl:px-32 pt-16 pb-8 bg-white border-t border-[#7B011E]/10">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-start justify-between pb-8 border-b border-[#7B011E]/20">
          {/* Brand Section */}
          <div className="mb-8 md:mb-0 md:w-1/3">
            <NavLink to="/" className="flex items-center space-x-3">
              <img
                className="w-12 h-12 object-contain"
                src={assets.logo}
                alt="FAIZIFFY Logo"
              />
              <p className="font-heading font-bold text-3xl text-[#7B011E] tracking-tight">
                FAIZIFFY
              </p>
            </NavLink>
            <p className="mt-4 max-w-xs text-[#2A2A2A] text-base leading-relaxed">
              Discover luxurious perfumes and fragrances delivered to your door.
              Trusted by thousands for an effortless and premium shopping experience.
            </p>
            {/* Social Media Icons */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors duration-300"
              >
                <FaFacebookF className="w-6 h-6" />
              </a>
              <a
                href="https://www.tiktok.com/@faiziffy..pk?_r=1&_t=ZS-91CbbbQfBl2"
                aria-label="TikTok"
                className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors duration-300"
              >
                <FaTiktok className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/faiziffy.pk/?igsh=Y2FsY2E5eXl4NHVo#"
                aria-label="Instagram"
                className="text-[#2A2A2A] hover:text-[#7B011E] transition-colors duration-300"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
            </div>
          </div>
          {/* Links Section */}
          <div className="flex flex-wrap justify-between w-full md:w-2/3 gap-8">
            {footerLinks.map((section, index) => (
              <div key={index} className="min-w-[120px]">
                <h3 className="font-heading font-semibold text-lg text-[#7B011E] mb-4">
                  {section.title}
                </h3>
                <ul className="text-sm space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.url}
                        className="text-[#2A2A2A] hover:text-[#7B011E] hover:underline transition-colors duration-200"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;