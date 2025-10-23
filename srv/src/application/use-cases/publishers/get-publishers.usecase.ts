import { PublisherEntity, PublisherRepository } from "../../../domain";

export class GetPublishersUseCase {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  async execute(): Promise<PublisherEntity[]> {
    const publishers = await this.publisherRepository.findAll();

    return publishers;
  }
}
