import { DeleteAuthorByIdUseCase } from "../../use-cases";

import {
  AuthorDatasourceImpl,
  AuthorRepositoryImpl,
} from "../../../infraestructure";
import { DeleteAuthorByIdController } from "../../../presentation";

export const makeDeleteAuthorByIdController = () => {
  const datasource = new AuthorDatasourceImpl();
  const repository = new AuthorRepositoryImpl(datasource);

  const useCase = new DeleteAuthorByIdUseCase(repository);

  return new DeleteAuthorByIdController(useCase);
};
