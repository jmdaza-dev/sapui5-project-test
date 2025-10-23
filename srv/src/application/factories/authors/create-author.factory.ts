import { CreateAuthorUseCase } from "../../use-cases";

import {
  AuthorDatasourceImpl,
  AuthorRepositoryImpl,
} from "../../../infraestructure";
import { CreateAuthorController } from "../../../presentation";

export const makeCreateAuthorController = () => {
  const datasource = new AuthorDatasourceImpl();
  const repository = new AuthorRepositoryImpl(datasource);

  const useCase = new CreateAuthorUseCase(repository);

  return new CreateAuthorController(useCase);
};
