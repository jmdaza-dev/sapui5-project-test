import {
  CreatePublisherUseCase,
  GetPublisherByIdUseCase,
} from "../../../application";

import {
  Controller,
  HttpNext,
  HttpRequest,
  HttpResponse,
} from "../../../infraestructure";

export class CreatePublisherController implements Controller {
  constructor(
    private readonly createPublisherUseCase: CreatePublisherUseCase
  ) {}

  async handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void> {
    try {
      const { name, book_id } = httpRequest.body;

      const publisher = await this.createPublisherUseCase.execute({
        name,
        book_id,
      });

      return {
        statusCode: 201,
        body: publisher,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
