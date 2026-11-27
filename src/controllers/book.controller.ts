import type { Request, Response } from "express";
import { bookService } from "../services/book.service.js";
import type { CreateBookInput, UpdateBookInput } from "../types/book.js";

export const getBooks = async (_request: Request, response: Response): Promise<void> => {
  response.status(200).json({ data: bookService.getAll() });
};

export const getBookById = async (request: Request<{ id: string }>, response: Response): Promise<void> => {
  response.status(200).json({ data: bookService.getById(request.params.id) });
};

export const createBook = async (request: Request, response: Response): Promise<void> => {
  const book = bookService.create(request.body as CreateBookInput);
  response.status(201).json({ data: book });
};

export const updateBook = async (request: Request<{ id: string }>, response: Response): Promise<void> => {
  const book = bookService.update(request.params.id, request.body as UpdateBookInput);
  response.status(200).json({ data: book });
};

export const deleteBook = async (request: Request<{ id: string }>, response: Response): Promise<void> => {
  bookService.delete(request.params.id);
  response.status(204).send();
};
