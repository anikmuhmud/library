import { motion } from "framer-motion";
function AboutUs() {
    return (   
        <>
        
         <section className="bg-gradient-to-b from-10% to-[#7b94ad] mt-10 py-10">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          
          {/* 🖼️ Image with Overlay Text */}
        
          <div className="hidden md:block text-center md:text-left space-y-5">
            <h3 className="text-4xl font-bold text-gray-900 leading-tight">
              Explore Thousands of Books 📚
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              Discover a world of knowledge and imagination. Search, read, and
              enjoy books from anywhere, anytime — for free!
            </p>
          </div>

         <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center md:justify-end"
          >
            <img
              src="https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?_gl=1*ekr01y*_ga*NDY0Mjc0MjI0LjE3NTA2MTExNzY.*_ga_8JE65Q40S6*czE3NTk4MDEyMzQkbzE1JGcxJHQxNzU5ODAxMzgzJGoxNiRsMCRoMA.."
              alt="Library"
              className="w-full max-w-md rounded-2xl shadow-xl hover:scale-105 transition-transform duration-500"
            />

            {/* 📝 Overlay Text */}
            <div className="absolute h-full inset-0 flex flex-col items-center justify-center bg-black/40 rounded-2xl text-center text-white p-4">
              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-3xl sm:text-5xl font-bold mb-3"
              >
                
                About Our Library!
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

        </div>
      </div>
        
    </section>
            <section className="bg-gradient-to-b from-5% to-[#7b94ad] py-10">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}   // হালকা নিচ থেকে উঠানো শুরু
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.05 }} // দ্রুত (0.35s)
            viewport={{ once: true, amount: 0.25 }} // 25% দেখা গেলেই ট্রিগার, আর একবার ট্রিগার হওয়া শেষ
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
                Explore life
               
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
               You can know About Us 📚
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
                Welcome to our library — a peaceful place for learning, reading, and discovery.
                We believe that books are the best way to explore the world of knowledge and imagination.
                Our library provides a wide range of books, from classic literature to modern science, history, religion, and technology.
            </p>
            <p>We aim to create a friendly and inspiring environment where students, researchers, and readers can grow their minds.
            With digital resources and a comfortable reading space, our library connects tradition with modern learning.

            Whether you are a passionate reader or a curious learner, our library is always open to help you find what you need.</p>
          </div>
        </div>
      </div>
        </section>
        
        
        </>
     );
}

export default AboutUs;