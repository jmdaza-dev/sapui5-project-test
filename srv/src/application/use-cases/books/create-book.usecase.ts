import {
  AppError,
  BookEntity,
  BookRepository,
  ICreateBookDto,
} from "../../../domain";

export class CreateBookUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(data: ICreateBookDto): Promise<BookEntity> {
    const bookCreated = await this.bookRepository.create(data);

    const book = await this.bookRepository.findOne(bookCreated.id);

    if (!book) {
      throw AppError.internalServer("Error creating book");
    }

    return book;
  }
}
