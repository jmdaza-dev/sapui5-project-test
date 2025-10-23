import { AppError, BookEntity, BookRepository } from "../../../domain";

export class GetBookByIdUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(id: number): Promise<BookEntity> {
    const book = await this.bookRepository.findOne(id);

    if (!book) {
      throw AppError.notFound("Book not found");
    }

    return book;
  }
}
