import { ICreatePublisherDto } from "../dtos";
import { PublisherEntity } from "../entities";

export abstract class PublisherRepository {
  abstract create(data: ICreatePublisherDto): Promise<PublisherEntity>;
  abstract delete(id: number): Promise<void>;
  abstract findAll(): Promise<PublisherEntity[]>;
  abstract findOne(id: number): Promise<PublisherEntity | null>;
}
