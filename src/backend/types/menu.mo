import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type MenuCategory = {
    id : Nat;
    name : Text;
    sortOrder : Nat;
  };

  public type MenuItem = {
    id : Nat;
    categoryId : Nat;
    name : Text;
    description : Text;
    price : Nat;
    image : ?Storage.ExternalBlob;
    isAvailable : Bool;
    sortOrder : Nat;
  };

  public type MenuItemInput = {
    categoryId : Nat;
    name : Text;
    description : Text;
    price : Nat;
    image : ?Storage.ExternalBlob;
    isAvailable : Bool;
    sortOrder : Nat;
  };
};
