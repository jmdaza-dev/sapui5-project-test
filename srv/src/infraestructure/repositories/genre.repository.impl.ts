import {
  GenreDatasource,
  GenreEntity,
  GenreRepository,
  ICreateGenreDto,
} from "../../domain";

export class GenreRepositoryImpl implements GenreRepository {
  constructor(private genreDatasource: GenreDatasource) {}

  async create(data: ICreateGenreDto): Promise<GenreEntity> {
    return this.genreDatasource.create(data);
  }

  async delete(id: number): Promise<void> {
    return this.genreDatasource.delete(id);
  }

  async findAll(): Promise<GenreEntity[]> {
    return this.genreDatasource.findAll();
  }

  async findOne(id: number): Promise<GenreEntity | null> {
    return this.genreDatasource.findOne(id);
  }
}
