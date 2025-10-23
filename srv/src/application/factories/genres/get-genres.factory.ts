import { GetGenresUseCase } from "../../use-cases";

import {
  GenreDatasourceImpl,
  GenreRepositoryImpl,
} from "../../../infraestructure";
import { GetGenresController } from "../../../presentation";

export const makeGetGenresController = () => {
  const datasource = new GenreDatasourceImpl();
  const repository = new GenreRepositoryImpl(datasource);

  const useCase = new GetGenresUseCase(repository);

  return new GetGenresController(useCase);
};
