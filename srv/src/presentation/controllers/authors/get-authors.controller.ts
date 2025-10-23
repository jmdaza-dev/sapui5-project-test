import { GetAuthorsUseCase } from "../../../application";
import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class GetAuthorsController implements Controller {
  constructor(private readonly getAuthorsUseCase: GetAuthorsUseCase) {}

  async handle(
    _httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const authors = await this.getAuthorsUseCase.execute();

      return {
        statusCode: 200,
        body: authors,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
