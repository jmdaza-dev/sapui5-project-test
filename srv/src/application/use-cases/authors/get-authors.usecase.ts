import { AuthorEntity, AuthorRepository } from "../../../domain";

export class GetAuthorsUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async execute(): Promise<AuthorEntity[]> {
    const authors = await this.authorRepository.findAll();

    return authors;
  }
}
