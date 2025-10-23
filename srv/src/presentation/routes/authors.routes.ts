import { Router } from "express";

import { routerAdapter } from "../../infraestructure";

import {
  makeCreateAuthorController,
  makeDeleteAuthorByIdController,
  makeGetAuthorByIdController,
  makeGetAuthorsController,
} from "../../application";

export class AuthorsRoutes {
  static get routes(): Router {
    const router = Router();

    router.get("/", routerAdapter(makeGetAuthorsController()));

    router.get("/:id", routerAdapter(makeGetAuthorByIdController()));

    router.delete("/:id", routerAdapter(makeDeleteAuthorByIdController()));

    router.post("/", routerAdapter(makeCreateAuthorController()));

    return router;
  }
}
