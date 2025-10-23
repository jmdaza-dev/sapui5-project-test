import { Author } from "./authors.interface";
import { Genre } from "./genres.interface";
import { Publisher } from "./publisher.interface";

export interface BooksResponse {
  statusCode: number;
  data: Book[];
}

export interface Book {
  id: number;
  title: string;
  rating: number;
  published_date: Date;
  author: Author;
  genre: Genre;
  publishers: Publisher[];
}

export interface CreateBook {
  title: string;
  rating: number;
  total_pages: number;
  published_date: string;
  author_id: number;
  genre_id: number;
}
