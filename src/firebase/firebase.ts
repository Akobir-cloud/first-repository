import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC8PNUfE2uqFSjmpiRRCatbZxZNbPQG6xY",
  authDomain: "store-4d461.firebaseapp.com",
  projectId: "store-4d461",
  databaseURL:"https://store-4d461-default-rtdb.firebaseio.com/",
  storageBucket: "store-4d461.firebasestorage.app",
  messagingSenderId: "188033718873",
  appId: "1:188033718873:web:7e2071ffced5b97f006f48",
  measurementId: "G-5ZFZJ5EJ8M"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
getFirestore(app)
 
export const db = getFirestore()
export const realtimeDataBase = getDatabase(app)