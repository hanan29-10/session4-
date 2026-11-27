import express from "express";
import { errorHandler, notFoundHandler } from "./middlewares/error-handler.js";
import { bookRouter } from "./routes/book.routes.js";

export const app = express();

app.use(express.json());
app.use("/api/books", bookRouter);
app.use(notFoundHandler);
app.use(errorHandler);
