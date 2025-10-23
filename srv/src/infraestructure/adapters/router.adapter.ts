import { Response, Request, NextFunction } from "express";

import { Controller, HttpRequest } from "./controller.adapter";

export const routerAdapter = (controller: Controller) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    const httpRequest: HttpRequest = {
      body: req.body,
      params: req.params,
    };

    controller
      .handle(httpRequest, next)
      .then((response) => {
        if (response) {
          res.status(response.statusCode).json({
            statusCode: response.statusCode,
            data: response.body,
          });
        }
      })
      .catch(next);
  };
};
