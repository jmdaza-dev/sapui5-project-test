import { ICreateAuthorDto } from "../dtos";
import { AuthorEntity } from "../entities";

export abstract class AuthorDatasource {
  abstract create(data: ICreateAuthorDto): Promise<AuthorEntity>;
  abstract delete(id: number): Promise<void>;
  abstract findAll(): Promise<AuthorEntity[]>;
  abstract findOne(id: number): Promise<AuthorEntity | null>;
}
