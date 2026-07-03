import Map "mo:core/Map";
import List "mo:core/List";

module {
  type OldActor = {};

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

  public func migration(_old : OldActor) : NewActor {
    {
      var menuCategories = List.empty();
      var menuItems = List.empty();
      var galleryPhotos = List.empty();
      var reservations = List.empty();
      var inquiries = List.empty();
      var reviews = List.empty();
      var adminUsers = Map.empty();
      var adminSessions = Map.empty();
      var siteSettings = { var value = {
        brandName = "POTROSA";
        tagline = "From Soil To Soul";
        phone = "+91-00000-00000";
        whatsappNumber = "+91-00000-00000";
        address = "Shop No 1–2, Opposite Samudayik Kendra, Behind WTP, Kalyan Colony, D-Block, Malviya Nagar, Jaipur, Rajasthan 302017";
        openingHours = "Mon-Sun: 8:00 AM – 10:00 PM";
        googleMapsUrl = "";
        instagramUrl = "";
        facebookUrl = "";
        enableReservations = true;
        enableReviews = true;
        enableGallery = true;
      } };
      var nextMenuId = { var value = 1 };
      var nextGalleryId = { var value = 1 };
      var nextReservationId = { var value = 1 };
      var nextInquiryId = { var value = 1 };
      var nextReviewId = { var value = 1 };
      var nextAdminId = { var value = 1 };
    };
  };
};
