import express, { Router } from "express";
import cors from "cors";

import { ErrorHandler } from "./presentation";

interface Options {
  port: number;
  routes: Router;
}

export class Server {
  private app = express();
  private port: number;
  private routes: Router;

  constructor(options: Options) {
    const { port, routes } = options;

    this.port = port;
    this.routes = routes;
  }

  middlewares() {
    this.app.use(cors());

    this.app.use(express.json());

    this.app.use(express.urlencoded({ extended: true }));

    this.app.use("/api/v1", this.routes);

    this.app.use(ErrorHandler.handle);

    this.app.use((req, res) => {
      res.status(404).json({
        success: false,
        code: "NOT_FOUND",
        message: `Route ${req.method} ${req.url} not found :(`,
      });
    });
  }

  start() {
    this.middlewares();

    this.listen();
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}
