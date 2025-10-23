import { CreateBookUseCase } from "../../use-cases";
import {
  BookDatasourceImpl,
  BookRepositoryImpl,
} from "../../../infraestructure";
import { CreateBookController } from "../../../presentation";

export const makeCreateBookController = () => {
  const datasource = new BookDatasourceImpl();
  const repository = new BookRepositoryImpl(datasource);

  const useCase = new CreateBookUseCase(repository);

  return new CreateBookController(useCase);
};
