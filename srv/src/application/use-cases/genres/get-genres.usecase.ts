import { GenreEntity, GenreRepository } from "../../../domain";

export class GetGenresUseCase {
  constructor(private readonly genreRepository: GenreRepository) {}

  async execute(): Promise<GenreEntity[]> {
    const genres = await this.genreRepository.findAll();

    return genres;
  }
}
