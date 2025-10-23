import { AppError, GenreRepository } from "../../../domain";

export class DeleteGenreByIdUseCase {
  constructor(private readonly genreRepository: GenreRepository) {}

  async execute(id: number): Promise<void> {
    const genre = await this.genreRepository.findOne(id);

    if (!genre) {
      throw AppError.notFound("Genre not found");
    }

    await this.genreRepository.delete(id);
  }
}
