import { AppError, AuthorEntity, AuthorRepository } from "../../../domain";

export class GetAuthorByIdUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async execute(id: number): Promise<AuthorEntity> {
    const author = await this.authorRepository.findOne(id);

    if (!author) {
      throw AppError.notFound("Author not found");
    }

    return author;
  }
}
