import { GetGenreByIdUseCase } from "../../use-cases";

import {
  GenreDatasourceImpl,
  GenreRepositoryImpl,
} from "../../../infraestructure";
import { GetGenreByIdController } from "../../../presentation";

export const makeGetGenreByIdController = () => {
  const datasource = new GenreDatasourceImpl();
  const repository = new GenreRepositoryImpl(datasource);

  const useCase = new GetGenreByIdUseCase(repository);

  return new GetGenreByIdController(useCase);
};
