import { GenreDatasource, GenreEntity, ICreateGenreDto } from "../../domain";

import Genre from "../database/models/genre.model";

export class GenreDatasourceImpl implements GenreDatasource {
  async create(data: ICreateGenreDto): Promise<GenreEntity> {
    const genre = await Genre.create(data);

    return GenreEntity.fromObject(genre);
  }

  async delete(id: number): Promise<void> {
    await Genre.destroy({ where: { id } });
  }

  async findAll(): Promise<GenreEntity[]> {
    const genres = await Genre.findAll({ attributes: ["id", "genre"] });

    return genres.map(GenreEntity.fromObject);
  }

  async findOne(id: number): Promise<GenreEntity | null> {
    const genre = await Genre.findOne({
      attributes: ["id", "genre"],
      where: { id },
    });

    return genre ? GenreEntity.fromObject(genre) : null;
  }
}
