import { AppError, PublisherRepository } from "../../../domain";

export class DeletePublisherByIdUseCase {
  constructor(private readonly publisherRepository: PublisherRepository) {}

  async execute(id: number): Promise<void> {
    const publisher = await this.publisherRepository.findOne(id);

    if (!publisher) {
      throw AppError.notFound("Publisher not found");
    }

    await this.publisherRepository.delete(id);
  }
}
