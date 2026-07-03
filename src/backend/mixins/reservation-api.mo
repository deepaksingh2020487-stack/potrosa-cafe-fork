import List "mo:core/List";
import Types "../types/reservation";
import ReservationLib "../lib/reservation";
import Time "mo:core/Time";
import Int "mo:core/Int";

mixin (
  reservations : List.List<Types.Reservation>,
  nextReservationId : { var value : Nat },
) {
  public query func listReservations() : async [Types.Reservation] {
    ReservationLib.listReservations(reservations);
  };

  public shared func submitReservation(input : Types.ReservationInput) : async Nat {
    let id = nextReservationId.value;
    nextReservationId.value := id + 1;
    let createdAt = Int.toNat(Time.now() / 1000000000);
    let reservation : Types.Reservation = {
      id;
      name = input.name;
      phone = input.phone;
      date = input.date;
      time = input.time;
      guests = input.guests;
      notes = input.notes;
      status = #pending;
      createdAt;
    };
    ReservationLib.addReservation(reservations, reservation);
    id;
  };

  public shared func updateReservationStatus(id : Nat, status : Types.ReservationStatus) : async () {
    ReservationLib.updateStatus(reservations, id, status);
  };

  public shared func deleteReservation(id : Nat) : async () {
    ReservationLib.deleteReservation(reservations, id);
  };
};
