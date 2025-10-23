import { AuthorDatasource, AuthorEntity, ICreateAuthorDto } from "../../domain";
import Author from "../database/models/author.model";

export class AuthorDatasourceImpl implements AuthorDatasource {
  async create(data: ICreateAuthorDto): Promise<AuthorEntity> {
    const author = await Author.create(data);

    return AuthorEntity.fromObject(author);
  }

  async delete(id: number): Promise<void> {
    await Author.destroy({ where: { id } });
  }

  async findAll(): Promise<AuthorEntity[]> {
    const authors = await Author.findAll({
      attributes: ["id", "name", "surname"],
    });

    return authors.map(AuthorEntity.fromObject);
  }

  async findOne(id: number): Promise<AuthorEntity | null> {
    const author = await Author.findOne({
      attributes: ["id", "name", "surname"],
      where: { id },
    });

    return author ? AuthorEntity.fromObject(author) : null;
  }
}
