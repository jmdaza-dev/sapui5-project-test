import { GetPublishersUseCase } from "../../use-cases";

import {
  PublisherDatasourceImpl,
  PublisherRepositoryImpl,
} from "../../../infraestructure";
import { GetPublishersController } from "../../../presentation";

export const makeGetPublishersController = () => {
  const datasource = new PublisherDatasourceImpl();
  const repository = new PublisherRepositoryImpl(datasource);

  const useCase = new GetPublishersUseCase(repository);

  return new GetPublishersController(useCase);
};
