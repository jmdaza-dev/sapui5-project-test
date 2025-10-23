import { GetAuthorsUseCase } from "../../use-cases";

import {
  AuthorDatasourceImpl,
  AuthorRepositoryImpl,
} from "../../../infraestructure";
import { GetAuthorsController } from "../../../presentation";

export const makeGetAuthorsController = () => {
  const datasource = new AuthorDatasourceImpl();
  const repository = new AuthorRepositoryImpl(datasource);

  const useCase = new GetAuthorsUseCase(repository);

  return new GetAuthorsController(useCase);
};
