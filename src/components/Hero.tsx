"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="text-center py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white relative overflow-hidden">
      {/* Profile Image */}
      <motion.img
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        src="/profile.jpg"
        alt="Profile"
        className="w-36 h-36 mx-auto rounded-full border-4 border-white shadow-xl"
      />

      {/* Heading */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="mt-6 text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent"
      >
        Assalam o Alaikum, Main Jamshaid Ameer hoon
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-4 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto"
      >
        Frontend Developer | Next.js | TailwindCSS | Stylish Web Applications
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 flex gap-4 justify-center"
      >
        <a
          href="/projects"
          className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition transform"
        >
          Mere Projects
        </a>
        <a
          href="/contact"
          className="bg-gradient-to-r from-pink-500 to-yellow-400 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition transform"
        >
          Rabtaa Karein
        </a>
      </motion.div>
    </section>
  );
}
