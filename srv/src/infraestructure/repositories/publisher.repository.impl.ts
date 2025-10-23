import {
  ICreatePublisherDto,
  PublisherDatasource,
  PublisherEntity,
  PublisherRepository,
} from "../../domain";

export class PublisherRepositoryImpl implements PublisherRepository {
  constructor(private readonly datasource: PublisherDatasource) {}

  async create(data: ICreatePublisherDto): Promise<PublisherEntity> {
    return this.datasource.create(data);
  }

  async delete(id: number): Promise<void> {
    return this.datasource.delete(id);
  }

  async findAll(): Promise<PublisherEntity[]> {
    return this.datasource.findAll();
  }

  async findOne(id: number): Promise<PublisherEntity | null> {
    return this.datasource.findOne(id);
  }
}
