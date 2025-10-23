import { AppError, GenreEntity, GenreRepository } from "../../../domain";

export class GetGenreByIdUseCase {
  constructor(private readonly genreRepository: GenreRepository) {}

  async execute(id: number): Promise<GenreEntity> {
    const genre = await this.genreRepository.findOne(id);

    if (!genre) {
      throw AppError.notFound("Genre not found");
    }

    return genre;
  }
}
