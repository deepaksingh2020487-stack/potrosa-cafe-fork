import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type GalleryPhoto = {
    id : Nat;
    image : Storage.ExternalBlob;
    caption : Text;
    category : Text;
    sortOrder : Nat;
    createdAt : Nat;
  };

  public type GalleryPhotoInput = {
    image : Storage.ExternalBlob;
    caption : Text;
    category : Text;
    sortOrder : Nat;
  };
};
