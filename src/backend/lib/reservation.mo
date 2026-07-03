import List "mo:core/List";
import Types "../types/reservation";

module {
  public type Reservation = Types.Reservation;
  public type ReservationInput = Types.ReservationInput;
  public type ReservationStatus = Types.ReservationStatus;

  public func listReservations(reservations : List.List<Reservation>) : [Reservation] {
    reservations.toArray();
  };

  public func addReservation(reservations : List.List<Reservation>, reservation : Reservation) : () {
    reservations.add(reservation);
  };

  public func updateStatus(reservations : List.List<Reservation>, id : Nat, status : ReservationStatus) : () {
    reservations.mapInPlace(func(r : Reservation) : Reservation {
      if (r.id == id) { { r with status = status } } else { r }
    });
  };

  public func deleteReservation(reservations : List.List<Reservation>, id : Nat) : () {
    let filtered = reservations.filter(func(r : Reservation) : Bool { r.id != id });
    reservations.clear();
    reservations.addAll(filtered.values());
  };
};
