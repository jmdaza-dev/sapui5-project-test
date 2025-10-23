import { DeletePublisherByIdUseCase } from "../../use-cases";

import {
  PublisherDatasourceImpl,
  PublisherRepositoryImpl,
} from "../../../infraestructure";
import { DeletePublisherByIdController } from "../../../presentation";

export const makeDeletePublisherByIdController = () => {
  const datasource = new PublisherDatasourceImpl();
  const repository = new PublisherRepositoryImpl(datasource);

  const useCase = new DeletePublisherByIdUseCase(repository);

  return new DeletePublisherByIdController(useCase);
};
