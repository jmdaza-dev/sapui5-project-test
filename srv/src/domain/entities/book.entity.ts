import { AuthorEntity } from "./author.entity";
import { GenreEntity } from "./genre.entity";
import { PublisherEntity } from "./publisher.entity";

export class BookEntity {
  constructor(
    public id: number,
    public title: string,
    public rating: number,
    public published_date: Date,
    public author: AuthorEntity,
    public genre: GenreEntity,
    public publishers?: PublisherEntity[]
  ) {}

  static fromObject(object: { [key: string]: any }): BookEntity {
    const { id, title, rating, published_date, author, genre, publishers } =
      object;

    return new BookEntity(
      id,
      title,
      rating,
      published_date,
      author,
      genre,
      publishers
    );
  }
}
