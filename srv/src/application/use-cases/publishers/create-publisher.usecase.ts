import {
  AppError,
  ICreatePublisherDto,
  PublisherEntity,
  PublisherRepository,
} from "../../../domain";

export class CreatePublisherUseCase {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  async execute(data: ICreatePublisherDto): Promise<PublisherEntity> {
    const publisherCreated = await this.publisherRepository.create(data);

    const publisher = await this.publisherRepository.findOne(
      publisherCreated.id
    );

    if (!publisher) {
      throw AppError.notFound("Error to created publisher.");
    }

    return publisher;
  }
}
