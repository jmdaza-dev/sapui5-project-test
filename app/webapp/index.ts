import ComponentContainer from "sap/ui/core/ComponentContainer";

new ComponentContainer({
  id: "container",
  name: "ui5.books-app",
  settings: {
    id: "books-app",
  },
  autoPrefixId: true,
  async: true,
}).placeAt("content");
