import {addDoc,collection,getDocs,deleteDoc,doc,query, where,updateDoc,} from "firebase/firestore";

import { db } from "./firebase/firebase";
import type {  Product } from "./categoryType";

export const createCategory = async (name: string) => {
  try {
    const docRef = await addDoc(collection(db, "Categories"), {
      name,
      createdAt: Date.now()
    });

    return docRef.id;
  } catch (error) {
    console.log(error);
  }
};

export const getCategories = async () => {
  try {
    const snapshot = await getDocs(collection(db, "Categories"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const deleteCategory = async (id: string) => {
  try {
    await deleteDoc(doc(db, "Categories", id));
  } catch (error) {
    console.log(error);
  }
};

export const getProductsByCategory = async (categoryId: string): Promise<Product[]> => {
  const q = query(
    collection(db, "Products"),
    where("categoryId", "==", categoryId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<Product, "id">)
  }));
};

export const createProduct = async (data: {
  name: string;
  price: string;
  imgUrl: string;
  categoryId: string;
}) => {
  try {
    await addDoc(collection(db, "Products"), {
      ...data,
      createdAt: Date.now()
    });
  } catch (error) {
    console.log(error);
  }
};




export const updateProduct = async (
  id: string,
  data: {
    name: string;
    price: string;
    imgUrl: string;
  }
) => {
  try {
    await updateDoc(doc(db, "Products", id), data);
  } catch (error) {
    console.log(error);
  }
};

export const deleteProduct = async (id: string) => {
  try {
    await deleteDoc(doc(db, "Products", id));
  } catch (error) {
    console.log(error);
  }
};

export const addToBasket = async (data: {
  id:string,
  productName: string;
  productPrice: string;
  imgUrl:string;
  userId:string;
  userEmail:string
  count:number
}) => {
  try {
    const docRef = await addDoc(
      collection(db, "Basket"),
      data
    );

    return docRef.id;
  } catch (error) {
    console.log(error);
  }
};



