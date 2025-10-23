import { DeleteBookByIdUseCase } from "../../use-cases";

import {
  BookDatasourceImpl,
  BookRepositoryImpl,
} from "../../../infraestructure";
import { DeleteBookByIdController } from "../../../presentation";

export const makeDeleteBookByIdController = () => {
  const datasource = new BookDatasourceImpl();
  const repository = new BookRepositoryImpl(datasource);

  const useCase = new DeleteBookByIdUseCase(repository);

  return new DeleteBookByIdController(useCase);
};
