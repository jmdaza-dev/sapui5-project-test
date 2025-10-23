import { GetAuthorByIdUseCase } from "../../use-cases";

import {
  AuthorDatasourceImpl,
  AuthorRepositoryImpl,
} from "../../../infraestructure";
import { GetAuthorByIdController } from "../../../presentation";

export const makeGetAuthorByIdController = () => {
  const datasource = new AuthorDatasourceImpl();
  const repository = new AuthorRepositoryImpl(datasource);

  const useCase = new GetAuthorByIdUseCase(repository);

  return new GetAuthorByIdController(useCase);
};
