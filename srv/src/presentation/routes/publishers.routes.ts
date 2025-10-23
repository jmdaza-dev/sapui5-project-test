import { Router } from "express";

import { routerAdapter } from "../../infraestructure";

import {
  makeCreatePublisherController,
  makeDeletePublisherByIdController,
  makeGetPublisherByIdController,
  makeGetPublishersController,
} from "../../application";

export class PublishersRoutes {
  static get routes(): Router {
    const router = Router();

    router.get("/", routerAdapter(makeGetPublishersController()));

    router.get("/:id", routerAdapter(makeGetPublisherByIdController()));

    router.delete("/:id", routerAdapter(makeDeletePublisherByIdController()));

    router.post("/", routerAdapter(makeCreatePublisherController()));

    return router;
  }
}
