import { GetGenresUseCase } from "../../../application/use-cases";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure/adapters";

export class GetGenresController implements Controller {
  constructor(private readonly getGenresUseCase: GetGenresUseCase) {}

  async handle(
    _httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const genres = await this.getGenresUseCase.execute();

      return {
        statusCode: 200,
        body: genres,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
