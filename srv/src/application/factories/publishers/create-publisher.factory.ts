import { CreatePublisherUseCase } from "../../use-cases";

import {
  PublisherDatasourceImpl,
  PublisherRepositoryImpl,
} from "../../../infraestructure";
import { CreatePublisherController } from "../../../presentation";

export const makeCreatePublisherController = () => {
  const datasource = new PublisherDatasourceImpl();
  const repository = new PublisherRepositoryImpl(datasource);

  const useCase = new CreatePublisherUseCase(repository);

  return new CreatePublisherController(useCase);
};
