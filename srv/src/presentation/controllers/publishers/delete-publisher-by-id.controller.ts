import { DeletePublisherByIdUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class DeletePublisherByIdController implements Controller {
  constructor(
    private readonly deletePublisherByIdUseCase: DeletePublisherByIdUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      await this.deletePublisherByIdUseCase.execute(+id);

      return {
        statusCode: 204,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
