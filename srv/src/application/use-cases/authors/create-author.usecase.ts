import {
  AuthorEntity,
  AuthorRepository,
  ICreateAuthorDto,
} from "../../../domain";

export class CreateAuthorUseCase {
  constructor(private readonly authorRepository: AuthorRepository) {}

  async execute(data: ICreateAuthorDto): Promise<AuthorEntity> {
    const author = await this.authorRepository.create(data);

    return author;
  }
}
