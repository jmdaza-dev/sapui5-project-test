import { DeleteGenreByIdUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class DeleteGenreByIdController implements Controller {
  constructor(
    private readonly deleteGenreByIdUseCase: DeleteGenreByIdUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      await this.deleteGenreByIdUseCase.execute(+id);

      return {
        statusCode: 204,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
