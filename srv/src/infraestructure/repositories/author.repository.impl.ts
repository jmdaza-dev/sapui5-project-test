import {
  AuthorDatasource,
  AuthorEntity,
  AuthorRepository,
  ICreateAuthorDto,
} from "../../domain";

export class AuthorRepositoryImpl implements AuthorRepository {
  constructor(private datasource: AuthorDatasource) {}

  async create(data: ICreateAuthorDto): Promise<AuthorEntity> {
    return this.datasource.create(data);
  }

  async delete(id: number): Promise<void> {
    return this.datasource.delete(id);
  }

  async findAll(): Promise<AuthorEntity[]> {
    return this.datasource.findAll();
  }

  async findOne(id: number): Promise<AuthorEntity | null> {
    return this.datasource.findOne(id);
  }
}
