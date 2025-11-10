import React from "react";
import { FaFacebook, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand / Logo */}
        <div className="text-lg font-semibold text-white">
          MarvinDev © {new Date().getFullYear()}
        </div>

        {/* Links */}
        <div className="flex gap-6">
          <a href="#hero" className="hover:text-accent transition-colors duration-200 text-white">
            Home
          </a>
          <a href="#about" className="hover:text-accent transition-colors duration-200 text-white">
            About
          </a>
          <a href="#projects" className="hover:text-accent transition-colors duration-200 text-white">
            Projects
          </a>
          <a href="#contact" className="hover:text-accent transition-colors duration-200 text-white">
            Contact
          </a>
        </div>

        {/* Social Media */}
        <div className="flex gap-4 text-2xl">
          <a
            href="https://facebook.com/marvin.blizz.503210"
            target="_blank"
            rel="noreferrer"
            className="transition-colors"
          >
            <FaFacebook className="text-white hover:text-blue-500" />
          </a>
          <a
            href="https://wa.me/+2349132324889"
            target="_blank"
            rel="noreferrer"
            className="transition-colors"
          >
            <FaWhatsapp className="text-white hover:text-green-500" />
          </a>
          <a
            href="mailto:Marvinbob30@gmail.com"
            className="transition-colors"
          >
            <FaEnvelope className="text-white hover:text-red-500" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
