import List "mo:core/List";
import Map "mo:core/Map";
import Types "../types/menu";
import Text "mo:core/Text";

module {
  public type MenuCategory = Types.MenuCategory;
  public type MenuItem = Types.MenuItem;
  public type MenuItemInput = Types.MenuItemInput;

  public func listCategories(categories : List.List<MenuCategory>) : [MenuCategory] {
    categories.toArray();
  };

  public func addCategory(categories : List.List<MenuCategory>, category : MenuCategory) : () {
    categories.add(category);
  };

  public func updateCategory(categories : List.List<MenuCategory>, category : MenuCategory) : () {
    categories.mapInPlace(func(c : MenuCategory) : MenuCategory {
      if (c.id == category.id) { category } else { c }
    });
  };

  public func deleteCategory(categories : List.List<MenuCategory>, id : Nat) : () {
    let filtered = categories.filter(func(c : MenuCategory) : Bool { c.id != id });
    categories.clear();
    categories.addAll(filtered.values());
  };

  public func listItems(items : List.List<MenuItem>) : [MenuItem] {
    items.toArray();
  };

  public func getItem(items : List.List<MenuItem>, id : Nat) : ?MenuItem {
    items.find(func(item : MenuItem) : Bool { item.id == id });
  };

  public func addItem(items : List.List<MenuItem>, item : MenuItem) : () {
    items.add(item);
  };

  public func updateItem(items : List.List<MenuItem>, item : MenuItem) : () {
    items.mapInPlace(func(i : MenuItem) : MenuItem {
      if (i.id == item.id) { item } else { i }
    });
  };

  public func deleteItem(items : List.List<MenuItem>, id : Nat) : () {
    let filtered = items.filter(func(i : MenuItem) : Bool { i.id != id });
    items.clear();
    items.addAll(filtered.values());
  };

  public func getItemsByCategory(items : List.List<MenuItem>, categoryId : Nat) : [MenuItem] {
    items.filter(func(item : MenuItem) : Bool { item.categoryId == categoryId }).toArray();
  };

  public func searchItems(items : List.List<MenuItem>, searchQuery : Text) : [MenuItem] {
    let q = searchQuery.toLower();
    if (q.size() == 0) { return items.toArray() };
    items.filter(func(item : MenuItem) : Bool {
      item.name.toLower().contains(#text q) or
      item.description.toLower().contains(#text q)
    }).toArray();
  };
};
