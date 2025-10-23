import { AppError, AuthorRepository } from "../../../domain";

export class DeleteAuthorByIdUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async execute(id: number): Promise<void> {
    const author = await this.authorRepository.findOne(id);

    if (!author) {
      throw AppError.notFound("Author not found");
    }

    await this.authorRepository.delete(id);
  }
}
