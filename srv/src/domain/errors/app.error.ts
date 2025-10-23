export enum HttpCode {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

interface AppErrorArgs {
  statusCode: number;
  message: string;
  name: string;
}

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly name: string;

  constructor({ message, statusCode, name }: AppErrorArgs) {
    super(message);

    this.statusCode = statusCode;
    this.name = name;
  }

  static notFound(message: string): AppError {
    return new AppError({
      name: "NotFoundError",
      message,
      statusCode: HttpCode.NOT_FOUND,
    });
  }

  static internalServer(message: string): AppError {
    return new AppError({
      name: "InternalServerError",
      message,
      statusCode: HttpCode.INTERNAL_SERVER_ERROR,
    });
  }
}
