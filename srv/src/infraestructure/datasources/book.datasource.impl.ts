import { BookDatasource, BookEntity, ICreateBookDto } from "../../domain";

import Author from "../database/models/author.model";
import Book from "../database/models/book.model";
import Genre from "../database/models/genre.model";
import Publisher from "../database/models/publisher.model";

export class BookDatasourceImpl implements BookDatasource {
  async create(data: ICreateBookDto): Promise<BookEntity> {
    const newBook = await Book.create(data);

    return BookEntity.fromObject(newBook);
  }

  async delete(id: number): Promise<void> {
    await Book.destroy({ where: { id } });
  }

  async findAll(): Promise<BookEntity[]> {
    const books = await Book.findAll({
      attributes: ["id", "title", "rating", "total_pages", "published_date"],
      include: [
        {
          association: "author",
          attributes: ["id", "name", "surname"],
          model: Author,
        },
        {
          association: "genre",
          attributes: ["id", "genre"],
          model: Genre,
        },
        {
          as: "publishers",
          attributes: ["id", "name"],
          model: Publisher,
        },
      ],
    });

    return books.map(BookEntity.fromObject);
  }

  async findOne(id: number): Promise<BookEntity | null> {
    const book = await Book.findOne({
      attributes: ["id", "title", "rating", "total_pages", "published_date"],
      include: [
        {
          association: "author",
          attributes: ["id", "name", "surname"],
          model: Author,
        },
        {
          association: "genre",
          attributes: ["id", "genre"],
          model: Genre,
        },
        {
          as: "publishers",
          attributes: ["id", "name"],
          model: Publisher,
        },
      ],
      where: { id },
    });

    return book ? BookEntity.fromObject(book) : null;
  }
}
