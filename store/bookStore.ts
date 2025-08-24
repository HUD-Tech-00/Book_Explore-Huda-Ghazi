import { create } from 'zustand'

export interface Book {
  id: number
  title: string
  author: string
  genre: string
  year: number
  cover: string
}

interface BookStore {
  books: Book[]
  toReadList: Book[]
  setBooks: (books: Book[]) => void
  addToReadList: (book: Book) => void
  removeFromReadList: (bookId: number) => void
}

export const useBookStore = create<BookStore>((set) => ({
  books: [],
  toReadList: [],
  setBooks: (books) => set({ books }),
  addToReadList: (book) =>
    set((state) => ({
      toReadList: state.toReadList.find((b) => b.id === book.id)
        ? state.toReadList
        : [...state.toReadList, book],
    })),
  removeFromReadList: (bookId) =>
    set((state) => ({
      toReadList: state.toReadList.filter((book) => book.id !== bookId),
    })),
}))