


// Contact.jsx
import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-white"
    >
      <motion.h2
        className="text-3xl md:text-5xl font-bold text-[#472607] mb-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h2>

      <motion.form
        action="https://formspree.io/f/xyzndgvr"
        method="POST"
        className="w-full max-w-lg bg-gray-50 rounded-xl shadow-lg p-8"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-accent outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-accent outline-none"
            required
          />
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Write your message here..."
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-accent outline-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-accent text-white font-semibold py-3 rounded-md hover:bg-accent/90 transition"
        >
          Send Message
        </button>
      </motion.form>

      <motion.div
        className="mt-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
      >

      </motion.div>
    </section>
  );
};

export default Contact;
