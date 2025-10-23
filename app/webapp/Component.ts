import Control from "sap/ui/core/Control";
import XMLView from "sap/ui/core/mvc/XMLView";
import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";
import ResourceModel from "sap/ui/model/resource/ResourceModel";

/**
 * @namespace ui5.books-app
 */

export default class Component extends UIComponent {
  public static metadata = {
    interfaces: ["sap.ui.core.IAsyncContentCreation"],
    manifest: "json",
  };

  init(): void {
    super.init();

    const i18nModel = new ResourceModel({
      bundleName: "ui5.books-app.i18n.i18n",
    });

    this.setModel(i18nModel, "i18n");

    this.getRouter().initialize();
  }

  createContent(): Control | Promise<Control | null> | null {
    return XMLView.create({
      viewName: "ui5.books-app.view.App",
      id: "app",
    });
  }
}
