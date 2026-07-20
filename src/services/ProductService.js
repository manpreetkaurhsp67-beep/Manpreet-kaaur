import ProductModel from '../models/ProductModel'

import { addDoc, collection, getDocs } from 'firebase/firestore'

import {db} from '../firebase/firebaseConfig'

class ProductService{
    async add(data){
        let newProduct = new ProductModel()
        newProduct.name = data.name
        newProduct.desc = data.desc
        newProduct.price = data.price
        newProduct.stock = data.stock
        newProduct.categoryId = data.categoryId

        await addDoc(collection(db, "products"), {...newProduct})
    }

       async all() {
        const querySnapshot = await getDocs(collection(db, "products"));
        let products = []
        querySnapshot.forEach((doc) => {
            products.push({ id: doc.id, ...doc.data() })
        });
        return products;
    }

}

export default new ProductService;