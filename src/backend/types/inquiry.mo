module {
  public type Inquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    status : InquiryStatus;
    createdAt : Nat;
  };

  public type InquiryStatus = {
    #new;
    #read;
    #replied;
  };

  public type InquiryInput = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };
};
