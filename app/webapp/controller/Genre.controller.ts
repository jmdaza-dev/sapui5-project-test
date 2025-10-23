import Controller from "sap/ui/core/mvc/Controller";
import JSONModel from "sap/ui/model/json/JSONModel";

import MessageToast from "sap/m/MessageToast";
import Dialog from "sap/m/Dialog";
import Input from "sap/m/Input";
import Button from "sap/m/Button";

import { genreApi } from "../services/api.service";

import { Genre as IGenre, CreateGenre, GenresResponse } from "../interfaces";
import Event from "sap/ui/base/Event";

export default class Genre extends Controller {
  private genresModel: JSONModel;
  private dialog: Dialog;

  onInit(): void {
    this.genresModel = new JSONModel();

    this.getView()?.setModel(this.genresModel, "genres");

    this.loadGenres();
  }

  async onOpenAddGenreDialog(): Promise<void> {
    this.dialog ??= (await this.loadFragment({
      name: "ui5.books-app.view.fragments.AddGenreDialog",
    })) as Dialog;

    this.dialog.open();
  }

  onCloseAddGenreDialog(): void {
    this.dialog.close();
  }

  async onDeleteGenre(event: Event): Promise<void> {
    const button = event.getSource() as Button;

    const context = button.getBindingContext("genres");

    if (!context) return;

    const genre = context.getObject() as IGenre;

    await this.deleteGenre(genre.id);
  }

  async onSaveGenre(): Promise<void> {
    const genre = (this.byId("genreNameInput") as Input).getValue();

    await this.saveGenre({ genre });
  }

  async deleteGenre(id: number): Promise<void> {
    await genreApi.delete(id);

    MessageToast.show("Género eliminado correctamente");

    const books = this.genresModel.getProperty("/") || [];

    const updatedBooks = books.filter((b: IGenre) => b.id !== id);

    this.genresModel.setProperty("/", updatedBooks);
  }

  async saveGenre(data: CreateGenre): Promise<void> {
    const result = await genreApi.post<CreateGenre, GenresResponse>(data);

    const genresData = this.genresModel.getData();

    genresData.push(result.data);

    this.genresModel.refresh();

    MessageToast.show("Libro agregado correctamente");

    this.onCloseAddGenreDialog();
  }

  async loadGenres(): Promise<any> {
    try {
      const response = await genreApi.getAll<GenresResponse>();

      const json = response.data;

      this.genresModel.setData(json);
    } catch (error) {
      MessageToast.show(error as string);
    }
  }
}
