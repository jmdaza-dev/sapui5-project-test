import { GetGenreByIdUseCase } from "../../../application/use-cases";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure/adapters";

export class GetGenreByIdController implements Controller {
  constructor(private readonly getGenreByIdUseCase: GetGenreByIdUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      const genre = await this.getGenreByIdUseCase.execute(+id);

      return {
        statusCode: 200,
        body: genre,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
