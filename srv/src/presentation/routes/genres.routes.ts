import { Router } from "express";

import { routerAdapter } from "../../infraestructure";

import {
  makeCreateGenreController,
  makeDeleteGenreByIdController,
  makeGetGenreByIdController,
  makeGetGenresController,
} from "../../application";

export class GenresRoutes {
  static get routes(): Router {
    const router = Router();

    router.get("/", routerAdapter(makeGetGenresController()));

    router.get("/:id", routerAdapter(makeGetGenreByIdController()));

    router.delete("/:id", routerAdapter(makeDeleteGenreByIdController()));

    router.post("/", routerAdapter(makeCreateGenreController()));

    return router;
  }
}
