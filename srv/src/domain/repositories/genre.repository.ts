import { ICreateGenreDto } from "../dtos";
import { GenreEntity } from "../entities";

export abstract class GenreRepository {
  abstract create(data: ICreateGenreDto): Promise<GenreEntity>;
  abstract delete(id: number): Promise<void>;
  abstract findAll(): Promise<GenreEntity[]>;
  abstract findOne(id: number): Promise<GenreEntity | null>;
}
