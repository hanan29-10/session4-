export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  available: boolean;
}

export type CreateBookInput = Omit<Book, "id">;

export type UpdateBookInput = Partial<CreateBookInput>;
