import List "mo:core/List";
import Types "../types/menu";
import MenuLib "../lib/menu";

mixin (
  menuCategories : List.List<Types.MenuCategory>,
  menuItems : List.List<Types.MenuItem>,
  nextMenuId : { var value : Nat },
) {
  public query func listMenuCategories() : async [Types.MenuCategory] {
    MenuLib.listCategories(menuCategories);
  };

  public query func listMenuItems() : async [Types.MenuItem] {
    MenuLib.listItems(menuItems);
  };

  public query func getMenuItem(id : Nat) : async ?Types.MenuItem {
    MenuLib.getItem(menuItems, id);
  };

  public query func getMenuItemsByCategory(categoryId : Nat) : async [Types.MenuItem] {
    MenuLib.getItemsByCategory(menuItems, categoryId);
  };

  public query func searchMenuItems(searchQuery : Text) : async [Types.MenuItem] {
    MenuLib.searchItems(menuItems, searchQuery);
  };

  public shared func addMenuCategory(name : Text, sortOrder : Nat) : async () {
    let id = nextMenuId.value;
    nextMenuId.value := id + 1;
    let category : Types.MenuCategory = { id; name; sortOrder };
    MenuLib.addCategory(menuCategories, category);
  };

  public shared func updateMenuCategory(id : Nat, name : Text, sortOrder : Nat) : async () {
    let category : Types.MenuCategory = { id; name; sortOrder };
    MenuLib.updateCategory(menuCategories, category);
  };

  public shared func deleteMenuCategory(id : Nat) : async () {
    MenuLib.deleteCategory(menuCategories, id);
  };

  public shared func addMenuItem(item : Types.MenuItemInput) : async () {
    let id = nextMenuId.value;
    nextMenuId.value := id + 1;
    let fullItem : Types.MenuItem = {
      id;
      categoryId = item.categoryId;
      name = item.name;
      description = item.description;
      price = item.price;
      image = item.image;
      isAvailable = item.isAvailable;
      sortOrder = item.sortOrder;
    };
    MenuLib.addItem(menuItems, fullItem);
  };

  public shared func updateMenuItem(id : Nat, item : Types.MenuItemInput) : async () {
    let fullItem : Types.MenuItem = {
      id;
      categoryId = item.categoryId;
      name = item.name;
      description = item.description;
      price = item.price;
      image = item.image;
      isAvailable = item.isAvailable;
      sortOrder = item.sortOrder;
    };
    MenuLib.updateItem(menuItems, fullItem);
  };

  public shared func deleteMenuItem(id : Nat) : async () {
    MenuLib.deleteItem(menuItems, id);
  };
};
