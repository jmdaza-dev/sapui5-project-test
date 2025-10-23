import {
  AppError,
  PublisherEntity,
  PublisherRepository,
} from "../../../domain";

export class GetPublisherByIdUseCase {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  async execute(id: number): Promise<PublisherEntity> {
    const publisher = await this.publisherRepository.findOne(id);

    if (!publisher) {
      throw AppError.notFound("Publisher not found");
    }

    return publisher;
  }
}
