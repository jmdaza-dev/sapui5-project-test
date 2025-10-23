import { GetAuthorByIdUseCase } from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class GetAuthorByIdController implements Controller {
  constructor(private readonly getAuthorByIdUseCase: GetAuthorByIdUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      const author = await this.getAuthorByIdUseCase.execute(+id);

      return {
        statusCode: 200,
        body: author,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
