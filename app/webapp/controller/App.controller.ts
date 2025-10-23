import { NavigationList$ItemSelectEvent } from "sap/tnt/NavigationList";
import SideNavigation from "sap/tnt/SideNavigation";

import Item from "sap/ui/core/Item";
import Controller from "sap/ui/core/mvc/Controller";
import UIComponent from "sap/ui/core/UIComponent";

export default class App extends Controller {
  onNavigationItemSelect(event: NavigationList$ItemSelectEvent): void {
    const selectedItem = event.getParameter("item") as Item;

    const selectedKey = selectedItem.getKey();

    this.handleNavigationLink(selectedKey);
  }

  toggleCollapse(): void {
    const oSideNavigation = this.byId("sideNavigation") as SideNavigation;

    const bExpanded = oSideNavigation.getExpanded();

    oSideNavigation.setExpanded(!bExpanded);
  }

  handleNavigationLink(key: string): void {
    const router = UIComponent.getRouterFor(this);

    switch (key) {
      case "toggleCollapse":
        this.toggleCollapse();
        break;
      case "books":
      case "genres":
      case "authors":
      case "publishers":
        router.navTo(key, {}, false);
        break;
    }
  }
}
