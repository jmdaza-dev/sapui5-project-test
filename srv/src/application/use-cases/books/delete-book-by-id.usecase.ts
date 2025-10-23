import { AppError, BookRepository } from "../../../domain";

export class DeleteBookByIdUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(id: number): Promise<void> {
    const book = await this.bookRepository.findOne(id);

    if (!book) {
      throw AppError.notFound("Book not found");
    }

    await this.bookRepository.delete(id);
  }
}
