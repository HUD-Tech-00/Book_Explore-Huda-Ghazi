"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import BookCard from "../../components/BookCard";
import { useBookStore } from "../../store/bookStore";

// Fallback books - 9 amazing books with beautiful covers!
const fallbackBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classic Fiction",
    year: 1925,
    cover:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Classic Fiction",
    year: 1960,
    cover:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian Fiction",
    year: 1949,
    cover:
      "https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=300&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    year: 1813,
    cover:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    genre: "Fantasy",
    year: 1997,
    cover:
      "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=300&h=400&fit=crop",
  },
  {
    id: 6,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Coming-of-age",
    year: 1951,
    cover:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
  },
  {
    id: 7,
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    genre: "Epic Fantasy",
    year: 1954,
    cover:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
  },
  {
    id: 8,
    title: "The Da Vinci Code",
    author: "Dan Brown",
    genre: "Mystery Thriller",
    year: 2003,
    cover:
      "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=300&h=400&fit=crop",
  },
  {
    id: 9,
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Philosophical Fiction",
    year: 1988,
    cover:
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop",
  },
];

export default function Home() {
  const { books, setBooks, toReadList } = useBookStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [apiStatus, setApiStatus] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter books based on search query
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setApiStatus("Connecting to API...");

        const response = await fetch(
          "https://zain-training.vercel.app/api/books"
        );

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const rawData = await response.json();
        console.log("Raw API Data:", rawData);

        // Handle different possible API response formats
        let booksData;

        if (Array.isArray(rawData)) {
          booksData = rawData;
        } else if (rawData.books && Array.isArray(rawData.books)) {
          booksData = rawData.books;
        } else if (rawData.data && Array.isArray(rawData.data)) {
          booksData = rawData.data;
        } else {
          throw new Error("API returned unexpected format");
        }

        // Transform data to match our format
        const transformedBooks = booksData.map((book, index) => ({
          id: book.id || index + 1,
          title: book.title || book.name || "Unknown Title",
          author: book.author || book.writer || "Unknown Author",
          genre: book.genre || book.category || "Unknown Genre",
          year: book.year || book.publishedYear || book.published || 2000,
          cover:
            book.cover ||
            book.image ||
            book.coverImage ||
            `https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop&sig=${index}`,
        }));

        setBooks(transformedBooks);
        setApiStatus("✅ API data loaded successfully!");
        setError("");
      } catch (err) {
        console.error("Full error details:", err);
        setError(`Using fallback books (API issue: ${err.message})`);
        setApiStatus("⚠️ API failed, showing sample books");
        setBooks(fallbackBooks);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [setBooks]);

  const clearSearch = () => {
    setSearchQuery("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600 mx-auto mb-6"></div>
          <p className="text-purple-800 text-lg font-medium">
            Loading your books...
          </p>
          <p className="text-purple-600 text-sm mt-2">{apiStatus}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50">
      {/* Header with beautiful purple gradient */}
      <header className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                🌟 Book Explorer
              </h1>
              <p className="text-purple-100 text-lg">
                Discover your next favorite read
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search books, authors, or genres..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-full border-2 border-blue-200 focus:border-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 text-purple-800 placeholder-purple-800 bg-gray-200 bg-opacity-30 backdrop-blur-sm"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                  {searchQuery && (
                    <button
                      onClick={clearSearch}
                      className="text-white hover:text-purple-200 transition-colors"
                    >
                      <span className="text-lg">✕</span>
                    </button>
                  )}
                  <span className="text-white text-xl">🔍</span>
                </div>
              </div>
            </div>

            <Link
              href="/my-list"
              className="bg-yellow-500 text-blue-800 px-6 py-3 rounded-full font-semibold shadow-md hover:bg-pink-200 hover:scale-105 transition-all duration-200 flex items-center gap-2 border-2 border-red-300"
            >
              <span className="text-xl"></span>
              Book Archive ({toReadList.length})
            </Link>
          </div>
        </div>
      </header>

      {/* Status Message with purple theme */}
      {(error || apiStatus) && (
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div
            className={`p-4 rounded-lg text-sm font-medium shadow-sm ${
              error
                ? "bg-amber-100 text-amber-800 border border-amber-200"
                : "bg-purple-100 text-purple-800 border border-purple-200"
            }`}
          >
            {error || apiStatus}
          </div>
        </div>
      )}

      {/* Search Results Info */}
      {searchQuery && (
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="bg-pink-50 text-purple-800 p-4 rounded-lg border border-pink-200">
            <div className="flex items-center justify-between">
              <span>
                {filteredBooks.length === 0
                  ? `No books found for "${searchQuery}"`
                  : `Found ${filteredBooks.length} book${
                      filteredBooks.length !== 1 ? "s" : ""
                    } for "${searchQuery}"`}
              </span>
              <button
                onClick={clearSearch}
                className="bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-full text-sm transition-colors"
              >
                Clear Search
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-purple-800 mb-4">
            Browse Books ({filteredBooks.length})
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full mx-auto"></div>
        </div>

        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📖</div>
            {searchQuery ? (
              <>
                <p className="text-purple-600 text-xl">
                  No books found matching your search
                </p>
                <p className="text-purple-500 text-sm mt-2">
                  Try searching with different keywords
                </p>
                <button
                  onClick={clearSearch}
                  className="mt-4 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full transition-colors shadow-lg font-semibold hover:shadow-xl transform hover:scale-105"
                >
                  Show All Books
                </button>
              </>
            ) : (
              <>
                <p className="text-purple-600 text-xl">
                  No books available at the moment
                </p>
                <p className="text-purple-500 text-sm mt-2">
                  Please try again later
                </p>
              </>
            )}
          </div>
        )}
      </main>
<footer className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 text-white text-center py-8 mt-10">
  <p className="text-sm">
    Developed by: <span className="font-semibold">Huda Ghazi</span>
  </p>
  <p className="text-sm mt-2">
    Contact: <a href="mailto:hudaghazi520@gmail.com" className="underline hover:text-gray-300">hudaghazi520@gmail.com</a>
  </p>
</footer>
    </div>
  );
}
