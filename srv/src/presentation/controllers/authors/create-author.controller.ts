import { CreateAuthorUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class CreateAuthorController implements Controller {
  constructor(private readonly createAuthorUseCase: CreateAuthorUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { name, surname } = httpRequest.body;

      const author = await this.createAuthorUseCase.execute({ name, surname });

      return {
        statusCode: 201,
        body: author,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
