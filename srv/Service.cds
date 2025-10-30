
service MyService {
    type User{
        Name:String;
        Email:String;
    }
  action Userlogin(name:String) returns array of User;
}