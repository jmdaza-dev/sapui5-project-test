import { GetBooksUseCase } from "../../use-cases";
import {
  BookDatasourceImpl,
  BookRepositoryImpl,
} from "../../../infraestructure";
import { GetBooksController } from "../../../presentation";

export const makeGetBooksController = () => {
  const datasource = new BookDatasourceImpl();
  const repository = new BookRepositoryImpl(datasource);

  const useCase = new GetBooksUseCase(repository);

  return new GetBooksController(useCase);
};
