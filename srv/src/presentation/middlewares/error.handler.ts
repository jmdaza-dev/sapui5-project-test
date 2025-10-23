import { Response, Request, NextFunction } from "express";

import { AppError } from "../../domain";

export class ErrorHandler {
  static handle(
    error: Error,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        statusCode: error.statusCode,
        name: error.name,
        message: error.message,
      });
    }

    return res.status(500).json({
      statusCode: 500,
      name: "InternalServerError",
      message: "Internal Server Error :(",
    });
  }
}
