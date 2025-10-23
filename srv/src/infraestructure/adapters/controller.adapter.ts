import { NextFunction } from "express";

export interface HttpResponse {
  statusCode: number;
  body?: any;
}

export interface HttpRequest {
  body: any;
  params: any;
}
export interface HttpNext {
  next: NextFunction;
}

export interface Controller {
  handle(
    httpRequest: HttpRequest,
    httpNext: HttpNext["next"]
  ): Promise<HttpResponse | void>;
}
