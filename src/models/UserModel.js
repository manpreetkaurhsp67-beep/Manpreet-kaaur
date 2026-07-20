export default class UserModel {
    id = ""
    name = ""
    email = ""
    phone = ""
    address = ""
    imageUrl = ""
    userType = 2 // 1= Admin, 2 = Customer
    status = true;
    createdAt = Date.now()
    updatedAt = ""
}