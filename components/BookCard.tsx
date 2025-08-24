import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useBookStore } from '../store/bookStore'

interface Book {
  id: number
  title: string
  author: string
  genre: string
  year: number
  cover: string
}

interface BookCardProps {
  book: Book
}

export default function BookCard({ book }: BookCardProps) {
  const { toReadList, addToReadList, removeFromReadList } = useBookStore()
  const router = useRouter()
  const isInReadList = toReadList.some(b => b.id === book.id)

  const handleReadListToggle = () => {
    if (isInReadList) {
      removeFromReadList(book.id)
      // Navigate back to main book list
      router.push('/')
    } else {
      addToReadList(book)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden border border-purple-100">
      <div className="relative">
        <img
          src={book.cover}
          alt={book.title}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop'
          }}
        />
        <div className="absolute top-2 right-2">
          <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
            {book.year}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">
            {book.title}
          </h3>
          <p className="text-purple-600 font-semibold mb-1">by {book.author}</p>
          <span className="inline-block bg-pink-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
            {book.genre}
          </span>
        </div>
        
        <div className="flex gap-3">
          <Link
            href={`/books/${book.id}`}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-center py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            📋 Details
          </Link>
          
          <button
            onClick={handleReadListToggle}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105 ${
              isInReadList
                ? 'bg-pink-500 hover:bg-pink-600 text-white'
                : 'bg-yellow-400 hover:bg-yellow-500 text-purple-800'
            }`}
          >
            {isInReadList ? 'Back ' : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  )
}