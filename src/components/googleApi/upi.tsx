
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BookCard from "./BookCard";

interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: {
      thumbnail?: string;
    };
    previewLink: string;
  };
}

const BestBook: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    // Islamic Books Query + 12 results
    fetch(
      "https://www.googleapis.com/books/v1/volumes?q=islamic+books&maxResults=12"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.items) {
          setBooks(data.items.slice(0, 12)); // force 12 only
        }
      })
      .catch((err) => {
        console.error("বই আনতে সমস্যা হয়েছে:", err);
      });
  }, []);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-green-50">
      {/* Section Title */}
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-800 mb-3">
          📚 Best Islamic Books
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Explore a collection of inspiring Islamic books — read anytime,
          anywhere, powered by Google Books API.
        </p>
      </motion.div>

      {/* Book Grid */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {books.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 text-lg animate-pulse">
            Loading Islamic books...
          </p>
        ) : (
          books.map((book) => (
            <motion.div
              key={book.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <BookCard book={book} />
            </motion.div>
          ))
        )}
      </motion.div>
    </section>
  );
};

export default BestBook;
