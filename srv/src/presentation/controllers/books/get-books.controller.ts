import { GetBooksUseCase } from "../../../application/use-cases";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure/adapters";

export class GetBooksController implements Controller {
  constructor(private readonly getBooksUseCase: GetBooksUseCase) {}

  async handle(
    _httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const books = await this.getBooksUseCase.execute();

      return {
        statusCode: 200,
        body: books,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
