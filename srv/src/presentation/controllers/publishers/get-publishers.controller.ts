import { GetPublishersUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class GetPublishersController implements Controller {
  constructor(private readonly getPublishersUseCase: GetPublishersUseCase) {}

  async handle(
    _httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const publishers = await this.getPublishersUseCase.execute();

      return {
        statusCode: 200,
        body: publishers,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
