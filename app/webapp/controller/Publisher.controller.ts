import Button from "sap/m/Button";
import Dialog from "sap/m/Dialog";
import Input from "sap/m/Input";
import MessageToast from "sap/m/MessageToast";
import Select from "sap/m/Select";

import Event from "sap/ui/base/Event";
import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";

import {
  Publisher as IPublisher,
  BooksResponse,
  CreatePublisher,
  PublishersResponse,
} from "../interfaces";

import { bookApi, publisherApi } from "../services/api.service";

export default class Publisher extends Controller {
  private booksModel: JSONModel;
  private publishersModel: JSONModel;
  private dialog: Dialog;

  onInit(): void {
    this.publishersModel = new JSONModel();

    this.getView()?.setModel(this.publishersModel, "publishers");

    this.loadPublishers();
  }

  async onOpenAddPublisherDialog(): Promise<void> {
    this.booksModel = new JSONModel();

    this.dialog ??= (await this.loadFragment({
      name: "ui5.books-app.view.fragments.AddPublisherDialog",
    })) as Dialog;

    await this.loadBooks();

    this.getView()?.setModel(this.booksModel, "books");

    this.dialog.open();
  }

  onCloseAddPublisherDialog(): void {
    this.dialog.close();
  }

  async onDeletePublisher(event: Event): Promise<void> {
    const button = event.getSource() as Button;

    const context = button.getBindingContext("publishers");

    if (!context) return;

    const publisher = context.getObject() as IPublisher;

    await publisherApi.delete(publisher.id);

    MessageToast.show("Editor eliminado correctamente");

    const publishers = this.publishersModel.getProperty("/") || [];

    const updatedPublishers = publishers.filter(
      (p: IPublisher) => p.id !== publisher.id
    );

    this.publishersModel.setProperty("/", updatedPublishers);
  }

  async onSavePublisher(): Promise<void> {
    const name = (this.byId("publisherNameInput") as Input).getValue();
    const book_id = +(
      this.byId("publisherBookSelect") as Select
    ).getSelectedKey();

    const newBook: CreatePublisher = {
      name,
      book_id,
    };

    try {
      const result = await publisherApi.post<
        CreatePublisher,
        PublishersResponse
      >(newBook);

      const publsihersData = this.publishersModel.getData();

      publsihersData.push(result.data);

      this.publishersModel.refresh();

      MessageToast.show("Editor agregado correctamente");

      this.onCloseAddPublisherDialog();
    } catch (error) {
      MessageToast.show("Ocurrió un error al guardar el libro");
    }
  }

  async loadPublishers(): Promise<void> {
    try {
      const response = await publisherApi.getAll<PublishersResponse>();

      const data = response.data;

      this.publishersModel.setData(data);
    } catch (error) {
      MessageToast.show(error as string);
    }
  }

  async loadBooks(): Promise<void> {
    try {
      const response = await bookApi.getAll<BooksResponse>();

      const data = response.data;

      this.booksModel.setData(data);
    } catch (error) {
      MessageToast.show(error as string);
    }
  }
}
