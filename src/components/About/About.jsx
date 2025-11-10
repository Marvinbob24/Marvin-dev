

// About.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import aboutImg from "../../assets/project/me.jpg"; 
// 👆 Make sure this path matches your actual image location

const About = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-white"
    >
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-5xl font-bold text-[#472607] mb-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl">
        {/* Image */}
        <motion.img
          src={aboutImg}
          alt="About"
          className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-xl border-4 border-gray-100"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        />

        {/* Text */}
        <motion.div
          className="text-center md:text-left max-w-xl"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-700 leading-relaxed">
            Hello! I'm{" "}
            <span className="font-semibold text-accent">Marvin Bob</span>, a
            passionate web developer with{" "}
            <span className="font-semibold">over 3 years of experience</span>{" "}
            in building modern, responsive, and user-friendly digital
            experiences.
            <br /> <br />
            I specialize in creating sleek, efficient, and scalable interfaces
            using{" "}
            <span className="font-semibold">
              React, Node.js, Express, MongoDB, and Tailwind CSS
            </span>
            . I value simplicity, performance, and clean design.
            {showMore && (
              <>
                <br /> <br />
                Over the years, I’ve worked on multiple projects — from
                personal portfolios and e-commerce platforms to full-stack web
                apps. I’m always eager to learn new technologies, improve my
                craft, and collaborate on meaningful digital experiences.
                <br /> <br />
                Beyond development, I enjoy exploring creative design, studying
                UX principles, and staying up to date with the latest
                front-end trends and tools.
              </>
            )}
          </p>

          {/* See More / See Less */}
          <button
            onClick={() => setShowMore(!showMore)}
            className="mt-5 text-accent font-semibold "
          >
            {showMore ? "See Less ▲" : "See More ▼"}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
