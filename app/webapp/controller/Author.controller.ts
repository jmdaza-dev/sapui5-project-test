import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";

import MessageToast from "sap/m/MessageToast";
import Dialog from "sap/m/Dialog";
import Input from "sap/m/Input";
import Button from "sap/m/Button";

import { authorApi } from "../services/api.service";

import {
  Author as IAuthor,
  GenresResponse,
  AuthorsResponse,
  CreateAuthor,
} from "../interfaces";
import Event from "sap/ui/base/Event";

export default class Genre extends Controller {
  private authorsModel: JSONModel;
  private dialog: Dialog;

  onInit(): void {
    this.authorsModel = new JSONModel();

    this.getView()?.setModel(this.authorsModel, "authors");

    this.loadAuthors();
  }

  async onOpenAddAuthorDialog(): Promise<void> {
    this.dialog ??= (await this.loadFragment({
      name: "ui5.books-app.view.fragments.AddAuthorDialog",
    })) as Dialog;

    this.dialog.open();
  }

  onCloseAddAuthorDialog(): void {
    this.dialog.close();
  }

  async onDeleteAuthor(event: Event): Promise<void> {
    const button = event.getSource() as Button;

    const context = button.getBindingContext("auhtors");

    if (!context) return;

    const author = context.getObject() as IAuthor;

    await this.deleteAuthor(author.id);
  }

  async onSaveAuthor(): Promise<void> {
    const name = (this.byId("authorNameInput") as Input).getValue();
    const surname = (this.byId("authorSurnameInput") as Input).getValue();

    await this.saveAuthor({ name, surname });
  }

  async deleteAuthor(id: number): Promise<void> {
    await authorApi.delete(id);

    MessageToast.show("Autor eliminado correctamente");

    const authors = this.authorsModel.getProperty("/") || [];

    const updatedAuthors = authors.filter((b: IAuthor) => b.id !== id);

    this.authorsModel.setProperty("/", updatedAuthors);
  }

  async saveAuthor(data: CreateAuthor): Promise<void> {
    const result = await authorApi.post<CreateAuthor, GenresResponse>(data);

    const genresData = this.authorsModel.getData();

    genresData.push(result.data);

    this.authorsModel.refresh();

    MessageToast.show("Autor agregado correctamente");

    this.onCloseAddAuthorDialog();
  }

  async loadAuthors(): Promise<any> {
    try {
      const response = await authorApi.getAll<AuthorsResponse>();

      const json = response.data;

      this.authorsModel.setData(json);
    } catch (error) {
      MessageToast.show(error as string);
    }
  }
}
