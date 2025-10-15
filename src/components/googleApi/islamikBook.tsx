import React, { useEffect, useState } from "react";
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

const BanglaStoryBooks: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    // Google Books query for Bangla story books
    fetch(
      "https://www.googleapis.com/books/v1/volumes?q=bangla+short+story+books&maxResults=12"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.items) {
          setBooks(data.items);
        }
      })
      .catch((err) => {
        console.error("বই আনতে সমস্যা হয়েছে:", err);
      });
  }, []);

  return (
    <section className="py-16 px-4 ">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#6b2e2e] mb-2">
          📚 নতুন বাংলা গল্পের বই
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          আবিষ্কার করুন বাংলা গল্পের নতুন বই — অনলাইনে পড়ুন সরাসরি Google Books থেকে।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.length === 0 ? (
          <p className="col-span-full text-center text-gray-500 text-lg">
            Loading Bangla story books...
          </p>
        ) : (
          books.map((book) => <BookCard key={book.id} book={book} />)
        )}
      </div>
    </section>
  );
};

export default BanglaStoryBooks;
