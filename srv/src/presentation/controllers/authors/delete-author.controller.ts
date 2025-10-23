import { DeleteAuthorByIdUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class DeleteAuthorByIdController implements Controller {
  constructor(
    private readonly deleteAuthorByIdUseCase: DeleteAuthorByIdUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      await this.deleteAuthorByIdUseCase.execute(+id);

      return {
        statusCode: 204,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
