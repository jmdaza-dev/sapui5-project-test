import { GetBookByIdUseCase } from "../../use-cases";

import {
  BookDatasourceImpl,
  BookRepositoryImpl,
} from "../../../infraestructure";
import { GetBookByIdController } from "../../../presentation";

export const makeGetBookByIdController = () => {
  const datasource = new BookDatasourceImpl();
  const repository = new BookRepositoryImpl(datasource);

  const useCase = new GetBookByIdUseCase(repository);

  return new GetBookByIdController(useCase);
};
