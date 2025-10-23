import { CreateGenreUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class CreateGenreController implements Controller {
  constructor(private readonly createGenreUseCase: CreateGenreUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { genre } = httpRequest.body;

      const createdGenre = await this.createGenreUseCase.execute({ genre });

      return {
        statusCode: 201,
        body: createdGenre,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
