module {
  public type Reservation = {
    id : Nat;
    name : Text;
    phone : Text;
    date : Text;
    time : Text;
    guests : Nat;
    notes : Text;
    status : ReservationStatus;
    createdAt : Nat;
  };

  public type ReservationStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  public type ReservationInput = {
    name : Text;
    phone : Text;
    date : Text;
    time : Text;
    guests : Nat;
    notes : Text;
  };
};
