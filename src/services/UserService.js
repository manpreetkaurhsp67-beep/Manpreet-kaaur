import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";
const dbPath = "users"
import { toast } from "react-toastify";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import UserModel from "../models/UserModel";
import AuthService from "./AuthService";


class UserService{
    async register(payload){
        const userRegister = await createUserWithEmailAndPassword(auth, payload.email, payload.password )
        
        let newUser = new UserModel()

        newUser.name = payload.name;
        newUser.email = payload.email;
        newUser.phone = payload.phone;
        newUser.userType = 2;
        newUser.id = userRegister.user.uid

        await setDoc(doc(db, "users", userRegister.user.uid), {...newUser})

    }


    async login(data) {
        console.log("ID:" , data);
        
        let userCredential = await signInWithEmailAndPassword(auth, data.email, data.password)
        const docRef = doc(db, dbPath, userCredential.user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            let user = docSnap.data()
            let authData = {
                name  : user.name,
                email  : user.email,
                uid  : user.uid,
                userType  : user.userType
            }
            AuthService.setData(authData)
            return user
        } else {
            toast.error("No such document!");
            console.log("No such document!");
            return false
        }
    }
}

export default new UserService