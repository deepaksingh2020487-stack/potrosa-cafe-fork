import Map "mo:core/Map";
import List "mo:core/List";

module {
  type OldActor = {
    var menuCategories : List.List<{
      id : Nat;
      name : Text;
      sortOrder : Nat;
    }>;
    var menuItems : List.List<{
      id : Nat;
      categoryId : Nat;
      name : Text;
      description : Text;
      price : Nat;
      image : ?Blob;
      isAvailable : Bool;
      sortOrder : Nat;
    }>;
    var galleryPhotos : List.List<{
      id : Nat;
      image : Blob;
      caption : Text;
      category : Text;
      sortOrder : Nat;
      createdAt : Nat;
    }>;
    var reservations : List.List<{
      id : Nat;
      name : Text;
      phone : Text;
      date : Text;
      time : Text;
      guests : Nat;
      notes : Text;
      status : { #pending; #confirmed; #cancelled };
      createdAt : Nat;
    }>;
    var inquiries : List.List<{
      id : Nat;
      name : Text;
      email : Text;
      phone : Text;
      message : Text;
      status : { #new; #read; #replied };
      createdAt : Nat;
    }>;
    var reviews : List.List<{
      id : Nat;
      name : Text;
      rating : Nat;
      text : Text;
      photo : ?Blob;
      status : { #pending; #approved; #rejected };
      createdAt : Nat;
    }>;
    var adminUsers : Map.Map<Text, {
      username : Text;
      passwordHash : Text;
      role : { #admin; #staff };
      createdAt : Nat;
    }>;
    var adminSessions : Map.Map<Text, {
      token : Text;
      username : Text;
      role : { #admin; #staff };
      expiresAt : Nat;
    }>;
    var siteSettings : { var value : {
      brandName : Text;
      tagline : Text;
      phone : Text;
      whatsappNumber : Text;
      address : Text;
      openingHours : Text;
      googleMapsUrl : Text;
      instagramUrl : Text;
      facebookUrl : Text;
      enableReservations : Bool;
      enableReviews : Bool;
      enableGallery : Bool;
    } };
    var nextMenuId : { var value : Nat };
    var nextGalleryId : { var value : Nat };
    var nextReservationId : { var value : Nat };
    var nextInquiryId : { var value : Nat };
    var nextReviewId : { var value : Nat };
    var nextAdminId : { var value : Nat };
  };

  type NewActor = {
    var menuCategories : List.List<{
      id : Nat;
      name : Text;
      sortOrder : Nat;
    }>;
    var menuItems : List.List<{
      id : Nat;
      categoryId : Nat;
      name : Text;
      description : Text;
      price : Nat;
      image : ?Blob;
      isAvailable : Bool;
      sortOrder : Nat;
    }>;
    var galleryPhotos : List.List<{
      id : Nat;
      image : Blob;
      caption : Text;
      category : Text;
      sortOrder : Nat;
      createdAt : Nat;
    }>;
    var reservations : List.List<{
      id : Nat;
      name : Text;
      phone : Text;
      date : Text;
      time : Text;
      guests : Nat;
      notes : Text;
      status : { #pending; #confirmed; #cancelled };
      createdAt : Nat;
    }>;
    var inquiries : List.List<{
      id : Nat;
      name : Text;
      email : Text;
      phone : Text;
      message : Text;
      status : { #new; #read; #replied };
      createdAt : Nat;
    }>;
    var reviews : List.List<{
      id : Nat;
      name : Text;
      rating : Nat;
      text : Text;
      photo : ?Blob;
      status : { #pending; #approved; #rejected };
      createdAt : Nat;
    }>;
    var adminUsers : Map.Map<Text, {
      username : Text;
      passwordHash : Text;
      role : { #admin; #staff };
      createdAt : Nat;
    }>;
    var adminSessions : Map.Map<Text, {
      token : Text;
      username : Text;
      role : { #admin; #staff };
      expiresAt : Nat;
    }>;
    var siteSettings : { var value : {
      brandName : Text;
      tagline : Text;
      phone : Text;
      whatsappNumber : Text;
      address : Text;
      openingHours : Text;
      googleMapsUrl : Text;
      instagramUrl : Text;
      facebookUrl : Text;
      enableReservations : Bool;
      enableReviews : Bool;
      enableGallery : Bool;
    } };
    var nextMenuId : { var value : Nat };
    var nextGalleryId : { var value : Nat };
    var nextReservationId : { var value : Nat };
    var nextInquiryId : { var value : Nat };
    var nextReviewId : { var value : Nat };
    var nextAdminId : { var value : Nat };
  };

  public func migration(old : OldActor) : NewActor {
    let oldSettings = old.siteSettings.value;
    {
      var menuCategories = old.menuCategories;
      var menuItems = old.menuItems;
      var galleryPhotos = old.galleryPhotos;
      var reservations = old.reservations;
      var inquiries = old.inquiries;
      var reviews = old.reviews;
      var adminUsers = old.adminUsers;
      var adminSessions = old.adminSessions;
      var siteSettings = { var value = {
        oldSettings with
        phone = "+91-84328-77788";
        whatsappNumber = "+91-84328-77788";
      } };
      var nextMenuId = old.nextMenuId;
      var nextGalleryId = old.nextGalleryId;
      var nextReservationId = old.nextReservationId;
      var nextInquiryId = old.nextInquiryId;
      var nextReviewId = old.nextReviewId;
      var nextAdminId = old.nextAdminId;
    };
  };
};
