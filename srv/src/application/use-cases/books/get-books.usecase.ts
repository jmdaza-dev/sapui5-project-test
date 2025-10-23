import { BookEntity, BookRepository } from "../../../domain";

export class GetBooksUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(): Promise<BookEntity[]> {
    const books = await this.bookRepository.findAll();

    return books;
  }
}
