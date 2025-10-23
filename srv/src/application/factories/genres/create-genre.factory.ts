import { CreateGenreUseCase } from "../../use-cases";

import {
  GenreDatasourceImpl,
  GenreRepositoryImpl,
} from "../../../infraestructure";
import { CreateGenreController } from "../../../presentation";

export const makeCreateGenreController = () => {
  const datasource = new GenreDatasourceImpl();
  const repository = new GenreRepositoryImpl(datasource);

  const useCase = new CreateGenreUseCase(repository);

  return new CreateGenreController(useCase);
};
