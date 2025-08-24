"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useBookStore } from "../../../../store/bookStore";

export default function BookDetails() {
  const params = useParams();
  const bookId = parseInt(params.id as string);

  const { books, addToReadList, removeFromReadList, toReadList } =
    useBookStore();
  const book = books.find((b) => b.id === bookId);
  const isInToReadList = toReadList.some((b) => b.id === bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Book not found
          </h1>
          <Link href="/" className="text-blue-500 hover:text-blue-700">
            Back to Book List
          </Link>
        </div>
      </div>
    );
  }

  const handleToggleToRead = () => {
    if (isInToReadList) {
      removeFromReadList(book.id);
    } else {
      addToReadList(book);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-yellow-200 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8">

          <h1 className="text-4xl font-bold text-white mb-2">Book Details</h1>
        </div>
<div className="flex justify-end pr-10">
  <Link
    href="/"
    className="bg-gradient-to-r from-purple-800 via-pink-400 to-indigo-700 inline-flex items-center gap-2 text-white px-6 py-3 rounded-full font-semibold transition-all duration-200 shadow-md hover:shadow-lg mb-4 hover:scale-105 transform"
  >
    Go Back
  </Link>
</div>


          
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3">
              <img
                src={book.cover}
                alt={`${book.title} cover`}
                className="w-full h-96 md:h-full object-cover"
              />
            </div>
            <div className="md:w-2/3 p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {book.title}
              </h2>
              <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Genre
                  </h3>
                  <p className="text-lg text-gray-900">{book.genre}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Year
                  </h3>
                  <p className="text-lg text-gray-900">{book.year}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Description
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  This is a classic work by {book.author}, published in{" "}
                  {book.year}. A masterpiece in the {book.genre} genre that has
                  captivated readers for generations with its compelling
                  narrative and timeless themes.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleToggleToRead}
                  className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                    isInToReadList
                      ? "bg-blue-800 text-white hover:bg-pink-600"
                      : "bg-yellow-500 text-white hover:bg-gray-600"
                  }`}
                >
                  {isInToReadList
                    ? "Remove from Book Archive"
                    : "Add to Book Archive"}
                </button>

                <Link
                  href="/my-list"
                  className="px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  View My List
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
