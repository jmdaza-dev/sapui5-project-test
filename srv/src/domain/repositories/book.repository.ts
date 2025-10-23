import { ICreateBookDto } from "../dtos";
import { BookEntity } from "../entities";

export abstract class BookRepository {
  abstract create(data: ICreateBookDto): Promise<BookEntity>;
  abstract delete(id: number): Promise<void>;
  abstract findAll(): Promise<BookEntity[]>;
  abstract findOne(id: number): Promise<BookEntity | null>;
}
