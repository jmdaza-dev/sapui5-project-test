import { Router } from "express";

import { routerAdapter } from "../../infraestructure";

import {
  makeCreateBookController,
  makeDeleteBookByIdController,
  makeGetBookByIdController,
  makeGetBooksController,
} from "../../application";

export class BooksRoutes {
  static get routes(): Router {
    const router = Router();

    router.get("/", routerAdapter(makeGetBooksController()));

    router.get("/:id", routerAdapter(makeGetBookByIdController()));

    router.delete("/:id", routerAdapter(makeDeleteBookByIdController()));

    router.post("/", routerAdapter(makeCreateBookController()));

    return router;
  }
}
