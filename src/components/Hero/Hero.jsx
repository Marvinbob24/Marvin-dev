// Hero.jsx
import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-white/80 to-gray-100"
    >
      {/* Heading */}
      <motion.h1
        className="text-4xl md:text-6xl font-extrabold text-[#472607] leading-tight"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I'm <span className="text-accent">Marvin Bob</span> 👋
        <br />
        A Passionate <span className="text-accent">Web Developer</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="mt-6 max-w-2xl text-lg md:text-xl text-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        I love building modern, responsive, and user-friendly web applications.
        Let's create something amazing together.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="mt-8 flex gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <a
          href="#projects"
          className="px-6 py-3 rounded-lg bg-accent text-white font-semibold hover:bg-accent/90 transition"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 rounded-lg border-2 border-accent text-accent font-semibold hover:bg-accent hover:text-white transition"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
