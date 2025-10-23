import { GenreEntity, GenreRepository, ICreateGenreDto } from "../../../domain";

export class CreateGenreUseCase {
  constructor(private readonly genreRepository: GenreRepository) {}

  async execute(data: ICreateGenreDto): Promise<GenreEntity> {
    const genre = await this.genreRepository.create(data);

    return genre;
  }
}
