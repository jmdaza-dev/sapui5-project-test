import { GetPublisherByIdUseCase } from "../../use-cases";

import {
  PublisherDatasourceImpl,
  PublisherRepositoryImpl,
} from "../../../infraestructure";
import { GetPublisherByIdController } from "../../../presentation";

export const makeGetPublisherByIdController = () => {
  const datasource = new PublisherDatasourceImpl();
  const repository = new PublisherRepositoryImpl(datasource);

  const useCase = new GetPublisherByIdUseCase(repository);

  return new GetPublisherByIdController(useCase);
};
