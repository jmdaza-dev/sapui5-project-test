import Button from "sap/m/Button";
import DatePicker from "sap/m/DatePicker";
import Dialog from "sap/m/Dialog";
import Input from "sap/m/Input";
import MessageToast from "sap/m/MessageToast";
import Select from "sap/m/Select";
import Event from "sap/ui/base/Event";
import DateFormat from "sap/ui/core/format/DateFormat";

import Controller from "sap/ui/core/mvc/Controller";

import JSONModel from "sap/ui/model/json/JSONModel";
import UIComponent from "sap/ui/core/UIComponent";
import ColumnListItem from "sap/m/ColumnListItem";
import { ListBase$ItemPressEvent } from "sap/m/ListBase";

import {
  Book as IBook,
  BooksResponse,
  GenresResponse,
  AuthorsResponse,
  CreateBook,
} from "../interfaces";

import { authorApi, bookApi, genreApi } from "../services/api.service";

export default class Book extends Controller {
  private booksModel: JSONModel;
  private authorsModel: JSONModel;
  private genresModel: JSONModel;
  private dialog: Dialog;

  onInit(): void {
    this.booksModel = new JSONModel();

    this.getView()?.setModel(this.booksModel, "books");

    this.loadBooks();
  }

  onSelectBook(event: ListBase$ItemPressEvent): void {
    const item = event.getParameter("listItem") as ColumnListItem;

    const router = UIComponent.getRouterFor(this);

    const context = item.getBindingContext("books");

    if (!context) return;

    const book = context.getObject() as IBook;

    router.navTo("BookDetail", {
      bookId: book.id,
    });
  }

  async onOpenAddBookDialog(): Promise<void> {
    this.authorsModel = new JSONModel();

    this.genresModel = new JSONModel();

    this.dialog ??= (await this.loadFragment({
      name: "ui5.books-app.view.fragments.AddBookDialog",
    })) as Dialog;

    await Promise.all([this.loadAuthors(), this.loadGenres()]);

    this.getView()?.setModel(this.authorsModel, "authors");
    this.getView()?.setModel(this.genresModel, "genres");

    this.dialog.open();
  }

  onCloseAddBookDialog(): void {
    this.dialog.close();
  }

  async onDeleteBook(event: Event): Promise<void> {
    const button = event.getSource() as Button;

    const context = button.getBindingContext("books");

    if (!context) return;

    const book = context.getObject() as IBook;

    await bookApi.delete(book.id);

    MessageToast.show("Libro eliminado correctamente");

    const books = this.booksModel.getProperty("/") || [];

    const updatedBooks = books.filter((b: IBook) => b.id !== book.id);

    this.booksModel.setProperty("/", updatedBooks);
  }

  async onSaveBook(): Promise<void> {
    const title = (this.byId("bookTitleInput") as Input).getValue();
    const author_id = +(
      this.byId("bookAuthorSelect") as Select
    ).getSelectedKey();
    const genre_id = +(this.byId("bookGenreSelect") as Select).getSelectedKey();
    const rating = +(this.byId("bookRatingInput") as Input).getValue();
    const total_pages = +(this.byId("bookTotalPagesInput") as Input).getValue();
    const published_date = (
      this.byId("bookDateInput") as DatePicker
    ).getDateValue();

    const dateFormat = DateFormat.getDateInstance({
      pattern: "yyyy-MM-dd",
    });

    const newBook: CreateBook = {
      title,
      author_id,
      genre_id,
      rating,
      total_pages,
      published_date: dateFormat.format(published_date as Date),
    };

    try {
      const result = await bookApi.post<CreateBook, BooksResponse>(newBook);

      const booksData = this.booksModel.getData();

      booksData.push(result.data);

      this.booksModel.refresh();

      MessageToast.show("Libro agregado correctamente");

      this.onCloseAddBookDialog();
    } catch (error) {
      MessageToast.show("Ocurrió un error al guardar el libro");
    }
  }

  async loadAuthors(): Promise<void> {
    try {
      const response = await authorApi.getAll<AuthorsResponse>();

      const data = response.data;

      this.authorsModel.setData(data);
    } catch (error) {
      MessageToast.show(error as string);
    }
  }

  async loadGenres(): Promise<void> {
    try {
      const response = await genreApi.getAll<GenresResponse>();

      const data = response.data;

      this.genresModel.setData(data);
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
