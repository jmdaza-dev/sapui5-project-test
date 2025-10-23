import { BookEntity } from "./book.entity";

export class PublisherEntity {
  constructor(
    public id: number,
    public name: string,
    public book: BookEntity
  ) {}

  static fromObject(object: { [key: string]: any }): PublisherEntity {
    const { id, name, book } = object;

    return new PublisherEntity(id, name, book);
  }
}
