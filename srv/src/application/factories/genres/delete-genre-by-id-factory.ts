import { DeleteGenreByIdUseCase } from "../../use-cases";

import {
  GenreDatasourceImpl,
  GenreRepositoryImpl,
} from "../../../infraestructure";
import { DeleteGenreByIdController } from "../../../presentation";

export const makeDeleteGenreByIdController = () => {
  const datasource = new GenreDatasourceImpl();
  const repository = new GenreRepositoryImpl(datasource);

  const useCase = new DeleteGenreByIdUseCase(repository);

  return new DeleteGenreByIdController(useCase);
};
