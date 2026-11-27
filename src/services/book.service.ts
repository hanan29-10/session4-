import { randomUUID } from "node:crypto";
import { AppError } from "../errors/app-error.js";
import type { Book, CreateBookInput, UpdateBookInput } from "../types/book.js";

/** Stores books only for the lifetime of the running server process. */
class BookService {
  private readonly books: Book[] = [];

  getAll(): Book[] {
    return this.books;
  }

  getById(id: string): Book {
    const book = this.books.find((item) => item.id === id);
    if (!book) {
      throw new AppError(404, "Book not found.");
    }
    return book;
  }

  create(input: CreateBookInput): Book {
    const book: Book = { id: randomUUID(), ...input };
    this.books.push(book);
    return book;
  }

  update(id: string, input: UpdateBookInput): Book {
    const book = this.getById(id);
    Object.assign(book, input);
    return book;
  }

  delete(id: string): void {
    const index = this.books.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new AppError(404, "Book not found.");
    }
    this.books.splice(index, 1);
  }
}

export const bookService = new BookService();
