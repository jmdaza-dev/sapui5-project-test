import {
  BookDatasource,
  BookEntity,
  BookRepository,
  ICreateBookDto,
} from "../../domain";

export class BookRepositoryImpl implements BookRepository {
  constructor(private readonly datasource: BookDatasource) {}

  async create(data: ICreateBookDto): Promise<BookEntity> {
    return this.datasource.create(data);
  }

  async delete(id: number): Promise<void> {
    return this.datasource.delete(id);
  }

  async findAll(): Promise<BookEntity[]> {
    return this.datasource.findAll();
  }

  async findOne(id: number): Promise<BookEntity | null> {
    return this.datasource.findOne(id);
  }
}
