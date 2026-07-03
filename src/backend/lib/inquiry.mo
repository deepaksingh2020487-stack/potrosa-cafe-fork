import List "mo:core/List";
import Types "../types/inquiry";

module {
  public type Inquiry = Types.Inquiry;
  public type InquiryInput = Types.InquiryInput;
  public type InquiryStatus = Types.InquiryStatus;

  public func listInquiries(inquiries : List.List<Inquiry>) : [Inquiry] {
    inquiries.toArray();
  };

  public func addInquiry(inquiries : List.List<Inquiry>, inquiry : Inquiry) : () {
    inquiries.add(inquiry);
  };

  public func updateStatus(inquiries : List.List<Inquiry>, id : Nat, status : InquiryStatus) : () {
    inquiries.mapInPlace(func(i : Inquiry) : Inquiry {
      if (i.id == id) { { i with status = status } } else { i }
    });
  };

  public func deleteInquiry(inquiries : List.List<Inquiry>, id : Nat) : () {
    let filtered = inquiries.filter(func(i : Inquiry) : Bool { i.id != id });
    inquiries.clear();
    inquiries.addAll(filtered.values());
  };
};
