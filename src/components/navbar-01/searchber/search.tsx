"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function BookSearch() {
  const [query, setQuery] = useState("");
  type Book = {
    id?: string;
    volumeInfo?: {
      title?: string;
      authors?: string[];
      publishedDate?: string;
      imageLinks?: {
        thumbnail?: string;
      };
    };
  };

  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);

  const SearchBar = async () => {
    if (query.trim() === "") {
      alert("Please enter something to search!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setBooks(data.items || []);
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks([]); // error হলে খালি করে দাও
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="  py-10 flex flex-col items-center">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-6 text-blue-600">📚 Google Book Search</h1>

      {/* Search bar */}
      <div className="flex items-center gap-2 max-w-md w-full px-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books..."
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
        />
        <button
          onClick={SearchBar}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mt-10 text-blue-600 font-semibold animate-pulse">
          Searching books...
        </div>
      )}

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10 px-6 w-full max-w-6xl">
        {books.map((book, i) => {
          const info = book?.volumeInfo || {}; // ✅ Safe check

          return (
            <motion.div
              key={book?.id || i} // ✅ fallback key
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={
                  info.imageLinks?.thumbnail ||
                  "https://via.placeholder.com/150x220?text=No+Image"
                }
                alt={info.title || "No title"}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
                  {info.title || "No Title Available"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {info.authors ? info.authors.join(", ") : "Unknown Author"}
                </p>
                {info.publishedDate && (
                  <p className="text-xs text-gray-400 mt-2">
                    Published: {info.publishedDate}
                  </p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Empty result */}
      {!loading && books.length === 0 && (
        <p className="text-gray-500 mt-10">No books found yet. Try searching something!</p>
      )}
    </div>
  );
}
