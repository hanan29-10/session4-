import { Router } from "express";
import { z } from "zod";
import { createBook, deleteBook, getBookById, getBooks, updateBook } from "../controllers/book.controller.js";
import { validateBody } from "../middlewares/validate.js";

const requiredText = z.string().trim().min(1, "Must not be empty.");

const createBookSchema = z.object({
  title: requiredText,
  author: requiredText,
  genre: requiredText,
  available: z.boolean({ invalid_type_error: "Available must be a boolean." }),
}).strict();

const updateBookSchema = createBookSchema.partial().refine(
  (body) => Object.keys(body).length > 0,
  { message: "Request body must include at least one book field." },
);

export const bookRouter = Router();

bookRouter.get("/", getBooks);
bookRouter.get("/:id", getBookById);
bookRouter.post("/", validateBody(createBookSchema), createBook);
bookRouter.patch("/:id", validateBody(updateBookSchema), updateBook);
bookRouter.delete("/:id", deleteBook);
