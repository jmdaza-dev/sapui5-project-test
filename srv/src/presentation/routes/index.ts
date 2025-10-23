import { Router } from "express";

import { BooksRoutes } from "./books.routes";
import { GenresRoutes } from "./genres.routes";
import { AuthorsRoutes } from "./authors.routes";
import { PublishersRoutes } from "./publishers.routes";

export class AppRoutes {
  public static get routes(): Router {
    const router = Router();

    router.use("/books", BooksRoutes.routes);
    router.use("/genres", GenresRoutes.routes);
    router.use("/authors", AuthorsRoutes.routes);
    router.use("/publishers", PublishersRoutes.routes);

    return router;
  }
}
