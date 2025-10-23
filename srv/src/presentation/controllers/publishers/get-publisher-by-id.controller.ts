import { GetPublisherByIdUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class GetPublisherByIdController implements Controller {
  constructor(
    private readonly getPublisherByIdUseCase: GetPublisherByIdUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      const publisher = await this.getPublisherByIdUseCase.execute(+id);

      return {
        statusCode: 200,
        body: publisher,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
