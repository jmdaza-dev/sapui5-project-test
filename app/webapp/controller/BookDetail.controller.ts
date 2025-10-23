import Controller from "sap/ui/core/mvc/Controller";
import { Route$PatternMatchedEvent } from "sap/ui/core/routing/Route";
import History from "sap/ui/core/routing/History";
import UIComponent from "sap/ui/core/UIComponent";

import ResourceModel from "sap/ui/model/resource/ResourceModel";
import JSONModel from "sap/ui/model/json/JSONModel";

import ResourceBundle from "sap/base/i18n/ResourceBundle";

import MessageToast from "sap/m/MessageToast";

export default class BookDetail extends Controller {
  private bookDetailModel!: JSONModel;

  onInit(): void {
    this.bookDetailModel = new JSONModel();

    this.getView()?.setModel(this.bookDetailModel, "book");

    const router = UIComponent.getRouterFor(this);

    router
      .getRoute("BookDetail")
      ?.attachPatternMatched(this.onObjectMatched, this);
  }

  onObjectMatched(event: Route$PatternMatchedEvent): void {
    const args = event.getParameter("arguments") as { bookId: string };

    this.loadBookDetail(args.bookId);
  }

  onNavBack(): void {
    const history = History.getInstance();

    const previousHash = history.getPreviousHash();

    if (previousHash !== undefined) {
      window.history.go(-1);
    } else {
      const router = UIComponent.getRouterFor(this);

      router.navTo("books", {}, true);
    }
  }

  formatBookTitle(bookName: string): string {
    if (!bookName) {
      return "cargando..";
    }

    const resourceBundle = <ResourceBundle>(
      (<ResourceModel>this.getView()?.getModel("i18n")).getResourceBundle()
    );

    return resourceBundle
      ? resourceBundle.getText("detailBookPageTitle", [bookName]) || ""
      : bookName;
  }

  async loadBookDetail(bookId: string): Promise<void> {
    try {
      const response = await fetch(
        `http://localhost:2904/api/v1/books/${bookId}`
      );

      const json = await response.json();

      this.bookDetailModel.setData(json.data);
    } catch (error) {
      MessageToast.show(error as string);
    }
  }
}
