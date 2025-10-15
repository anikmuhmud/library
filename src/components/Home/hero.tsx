import { motion } from "framer-motion";
import SearchBar from "@/components/navbar-01/searchber/search";

export default function HeroPage() {
  return (
    <section className="bg-gradient-to-b from-5% to-[#7b94ad] py-10">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          
          {/* 🖼️ Image with Overlay Text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center md:justify-end"
          >
            <img
              src="https://images.pexels.com/photos/13883386/pexels-photo-13883386.jpeg?_gl=1*1ihmtd0*_ga*NDY0Mjc0MjI0LjE3NTA2MTExNzY.*_ga_8JE65Q40S6*czE3NTk3NTEwNzgkbzEzJGcxJHQxNzU5NzUxMjEyJGoxMCRsMCRoMA.."
              alt="Library"
              className="w-full max-w-md rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
            />

            {/* 📝 Overlay Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 rounded-2xl text-center text-white p-4">
              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-3xl sm:text-5xl font-bold mb-3"
              >
                Welcome to Our Online Library!
              </motion.h2>

              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-lg sm:text-2xl font-semibold text-yellow-300"
              >
                Read. Learn. Grow.
              </motion.span>
            </div>
          </motion.div>

          
          <div className="hidden md:block text-center md:text-left space-y-5">
            <h3 className="text-4xl font-bold text-gray-900 leading-tight">
              Explore Thousands of Books 📚
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              Discover a world of knowledge and imagination. Search, read, and
              enjoy books from anywhere, anytime — for free!
            </p>
          </div>
        </div>
      </div>

      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-10 flex justify-center px-4"
      >
        <SearchBar />
      </motion.div>
    </section>
  );
}
