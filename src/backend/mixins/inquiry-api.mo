import List "mo:core/List";
import Types "../types/inquiry";
import InquiryLib "../lib/inquiry";
import Time "mo:core/Time";
import Int "mo:core/Int";

mixin (
  inquiries : List.List<Types.Inquiry>,
  nextInquiryId : { var value : Nat },
) {
  public query func listInquiries() : async [Types.Inquiry] {
    InquiryLib.listInquiries(inquiries);
  };

  public shared func submitInquiry(input : Types.InquiryInput) : async Nat {
    let id = nextInquiryId.value;
    nextInquiryId.value := id + 1;
    let createdAt = Int.toNat(Time.now() / 1000000000);
    let inquiry : Types.Inquiry = {
      id;
      name = input.name;
      email = input.email;
      phone = input.phone;
      message = input.message;
      status = #new;
      createdAt;
    };
    InquiryLib.addInquiry(inquiries, inquiry);
    id;
  };

  public shared func updateInquiryStatus(id : Nat, status : Types.InquiryStatus) : async () {
    InquiryLib.updateStatus(inquiries, id, status);
  };

  public shared func deleteInquiry(id : Nat) : async () {
    InquiryLib.deleteInquiry(inquiries, id);
  };
};
