"use client";
import { motion } from "framer-motion";

type Project = {
  id: number;
  title: string;
  image: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition overflow-hidden cursor-pointer"
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-52 object-cover transform hover:scale-110 transition duration-500"
      />
      <div className="p-5">
        <h3 className="text-xl font-bold text-blue-600">{project.title}</h3>
        <p className="text-gray-600 mt-2">
          Ye ek zabardast project hai jo meri skills aur creativity ko dikhata hai.
        </p>
      </div>
    </motion.div>
  );
}
