import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type Review = {
    id : Nat;
    name : Text;
    rating : Nat;
    text : Text;
    photo : ?Storage.ExternalBlob;
    status : ReviewStatus;
    createdAt : Nat;
  };

  public type ReviewStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type ReviewInput = {
    name : Text;
    rating : Nat;
    text : Text;
    photo : ?Storage.ExternalBlob;
  };
};
