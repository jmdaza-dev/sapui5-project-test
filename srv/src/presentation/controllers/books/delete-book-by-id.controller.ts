import { DeleteBookByIdUseCase } from "../../../application/use-cases";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure/adapters";

export class DeleteBookByIdController implements Controller {
  constructor(private readonly deleteBookByIdUseCase: DeleteBookByIdUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      await this.deleteBookByIdUseCase.execute(+id);

      return {
        statusCode: 204,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
