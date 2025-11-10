// Projects.jsx
import React from "react";
import { motion } from "framer-motion";


// 🖼️ Import local images
import cookify from "../../assets/project/cookify.png";
import course from "../../assets/project/course.png";
import portfolio from "../../assets/project/portfolio.png";

// const projects = [
//   {
//     title: "Reciepe Website",
//     description: "A modern, responsive food reciepe website built with React and Tailwind CSS.",
//     image: "https://via.placeholder.com/400x250.png?text=Project+1",
//     link: "https://cookifyn.netlify.app/",
//     target: "Blank",
//   },
//   {
//     title: "Cryto online Trading course",
//     description: "Full-stack crypto trading course platform with user authentication.",
//     image: "https://via.placeholder.com/400x250.png?text=Project+2",
//     link: "https://academy.marisbiz.com/home/course/basic-crypto-trading-course/1/?ref=4dbiskuyqi6",
//   },
//   {
//     title: "Portfolio",
//     description: "A personal portfolio website to showcase projects and skills.",
//     image: "https://via.placeholder.com/400x250.png?text=Project+3",
//     link: "https://kelvin111jnr.github.io/DevCrack/",
//   },
// ];


const projects = [
  {
    title: "Recipe Website",
    description:
      "A modern, responsive food recipe website built with React and Tailwind CSS.",
    image: cookify,
    link: "https://cookifyn.netlify.app/",
  },
  {
    title: "Crypto Online Trading Course",
    description:
      "Full-stack crypto trading course platform with user authentication.",
    image: course,
    link: "https://academy.marisbiz.com/home/course/basic-crypto-trading-course/1/?ref=4dbiskuyqi6",
  },
  {
    title: "portfolio",
    description:
      "A personal portfolio website to showcase projects and skills.",
    image: portfolio,
    link: "https://kelvin111jnr.github.io/DevCrack/",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20 bg-gray-50 text-[#472607]"
    >
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-5xl font-bold text-center mb-12 text-[#472607] mb-8"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                className="text-accent font-semibold hover:underline"
              >
                View Project →
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
