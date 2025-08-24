"use client";
import Link from "next/link";
import BookCard from "../../../components/BookCard";
import { useBookStore } from "../../../store/bookStore";

export default function MyReadList() {
  const { toReadList, removeFromReadList } = useBookStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50">
      {/* Header with purple theme */}
<header className="bg-gradient-to-r from-purple-600 via-yellow-200 to-indigo-700 shadow-lg">
  <div className="max-w-7xl mx-auto px-4 py-8">
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
      
      {/* Left side: Title and Description */}
      <div className="text-center sm:text-left">
        <h1 className="text-4xl font-bold text-white mb-2">
          💜 My Book List
        </h1>
        <p className="text-purple-100 text-lg">
          Books you want to read later
        </p>
      </div>

      {/* Right side: Button */}
      <div className="sm:self-start">
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-purple-700 px-6 py-3 rounded-full font-semibold transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 transform"
        >
          Back
        </Link>
      </div>
      
    </div>
  </div>
</header>


      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        {toReadList.length > 0 ? (
          <>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-purple-800 mb-4">
                {toReadList.length} book{toReadList.length !== 1 ? "s" : ""} in
                your list
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {toReadList.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="text-8xl mb-6"></div>
            <h2 className="text-3xl font-bold text-purple-600 mb-4">
              Your reading list is empty
            </h2>
            <p className="text-purple-500 text-lg mb-8 max-w-md mx-auto">
              Start building your reading list by adding books from the main
              collection!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              🌟 Explore Books
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
