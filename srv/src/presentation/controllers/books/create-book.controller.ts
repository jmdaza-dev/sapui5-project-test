import {
  CreateBookUseCase,
  GetBookByIdUseCase,
} from "../../../application/use-cases";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure/adapters";

export class CreateBookController implements Controller {
  constructor(private readonly createBookUseCase: CreateBookUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const {
        title,
        rating,
        total_pages,
        published_date,
        author_id,
        genre_id,
      } = httpRequest.body;

      const book = await this.createBookUseCase.execute({
        title,
        rating,
        total_pages,
        published_date,
        author_id,
        genre_id,
      });

      return {
        statusCode: 201,
        body: book,
      };
    } catch (error) {
      console.log(error);
      httpNext(error);
    }
  }
}
