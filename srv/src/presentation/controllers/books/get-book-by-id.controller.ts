import { GetBookByIdUseCase } from "../../../application/use-cases";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure/adapters";

export class GetBookByIdController implements Controller {
  constructor(private readonly getBookByIdUseCase: GetBookByIdUseCase) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      const book = await this.getBookByIdUseCase.execute(+id);

      return {
        statusCode: 200,
        body: book,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
