import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

interface Stat {
  id: number;
  number: number;
  title: string;
  description: string;
}

const stats: Stat[] = [
  {
    id: 1,
    number: 900,
    title: "Global styles + variables",
    description:
      "Super smart global color, typography and effects styles + variables!",
  },
  {
    id: 2,
    number: 10000,
    title: "Components and variants",
    description: "We've thought of everything you need so you don't have to.",
  },
  {
    id: 3,
    number: 420,
    title: "Page design examples",
    description: "A whopping 420+ ready-to-go desktop and mobile page examples.",
  },
  {
    id: 4,
    number: 2000,
    title: "Icons and logos",
    description: "All the icons you'll need, including country flags and payments.",
  },
];

// Parent variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
};

// Item variants
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const AnimatedStats: React.FC = () => {
  const [reload, setReload] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  // Counter animation
  useEffect(() => {
    const duration = 1500; // total animation time
    const interval = 20; // update every 20ms
    const increments = stats.map((s) => s.number / (duration / interval));
    let tempCounts = Array(stats.length).fill(0);
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      tempCounts = tempCounts.map(
        (c, i) => Math.min(c + increments[i], stats[i].number)
      );
      setCounts([...tempCounts]);

      if (currentStep * interval >= duration) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [reload]);

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-7xl mx-auto w-full py-12 px-6 xl:px-0">
        <h2 className="text-4xl md:text-5xl font-semibold text-center tracking-tighter">
          The perfect starting point for any project
        </h2>
        <p className="mt-6 text-center mx-auto text-lg max-w-4xl text-gray-600">
          The world's most advanced UI kit for Figma. Meticulously crafted with
          100% Auto Layout 5.0, variables, smart variants, and WCAG accessibility.
        </p>

        {/* Reload Button */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setReload((prev) => !prev)}
            className="bg-blue-600 text-white py-2 px-5 rounded-full hover:bg-blue-700 transition"
          >
            Stay Here
          </button>
        </div>

        <motion.div
          className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-16 justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              className="text-center"
            >
              <span className="text-5xl md:text-6xl tracking-tight font-semibold">
                {Math.floor(counts[index])}+
              </span>
              <p className="mt-6 font-medium text-xl">{stat.title}</p>
              <p className="mt-2 text-gray-500 hidden sm:block">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AnimatedStats;
