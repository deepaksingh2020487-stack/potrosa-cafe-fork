import List "mo:core/List";
import Types "../types/gallery";
import GalleryLib "../lib/gallery";
import Time "mo:core/Time";
import Int "mo:core/Int";

mixin (
  galleryPhotos : List.List<Types.GalleryPhoto>,
  nextGalleryId : { var value : Nat },
) {
  public query func listGalleryPhotos() : async [Types.GalleryPhoto] {
    GalleryLib.listPhotos(galleryPhotos);
  };

  public query func getGalleryPhotosByCategory(category : Text) : async [Types.GalleryPhoto] {
    GalleryLib.getPhotosByCategory(galleryPhotos, category);
  };

  public shared func addGalleryPhoto(photo : Types.GalleryPhotoInput) : async () {
    let id = nextGalleryId.value;
    nextGalleryId.value := id + 1;
    let createdAt = Int.toNat(Time.now() / 1000000000);
    let fullPhoto : Types.GalleryPhoto = {
      id;
      image = photo.image;
      caption = photo.caption;
      category = photo.category;
      sortOrder = photo.sortOrder;
      createdAt;
    };
    GalleryLib.addPhoto(galleryPhotos, fullPhoto);
  };

  public shared func deleteGalleryPhoto(id : Nat) : async () {
    GalleryLib.deletePhoto(galleryPhotos, id);
  };
};
