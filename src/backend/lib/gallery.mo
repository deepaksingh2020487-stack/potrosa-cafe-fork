import List "mo:core/List";
import Types "../types/gallery";

module {
  public type GalleryPhoto = Types.GalleryPhoto;
  public type GalleryPhotoInput = Types.GalleryPhotoInput;

  public func listPhotos(photos : List.List<GalleryPhoto>) : [GalleryPhoto] {
    photos.toArray();
  };

  public func addPhoto(photos : List.List<GalleryPhoto>, photo : GalleryPhoto) : () {
    photos.add(photo);
  };

  public func deletePhoto(photos : List.List<GalleryPhoto>, id : Nat) : () {
    let filtered = photos.filter(func(p : GalleryPhoto) : Bool { p.id != id });
    photos.clear();
    photos.addAll(filtered.values());
  };

  public func getPhotosByCategory(photos : List.List<GalleryPhoto>, category : Text) : [GalleryPhoto] {
    photos.filter(func(p : GalleryPhoto) : Bool { p.category == category }).toArray();
  };
};
