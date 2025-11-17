import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-3xl p-10 shadow-xl text-center"
    >
      <h1 className="text-4xl font-bold">Welcome to Learnify</h1>
      <p className="mt-3 text-indigo-100 text-lg">
        Learn from beginner to expert — project-based and practical.
      </p>
    </motion.div>
  );
}
