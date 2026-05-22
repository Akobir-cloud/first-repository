import {  collection, getDocs } from "firebase/firestore";
import { useEffect } from "react";
import { db } from "./firebase/firebase";
import { Route, Routes } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import { AuthProvider } from "./providers/authProviders";
import Admin from "./Admin";
import UserPage from "./userPage";
import Basket from "./BasketPage";
import OrderPage from "./orderPage";

function App() {

  useEffect(()=>{
    getUser()
  },[])

const getUser=async()=>{
const querySnapshot = await getDocs(collection(db, "User"));
const users = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }))
console.log(users);
}
  return (
    <div>
 <AuthProvider>
     <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
       <Route path="/admin" element={<Admin />} />
        <Route path="/orders" element={<OrderPage/>} />
       <Route path="/" element={<UserPage/>} />
        <Route path="/basket" element={<Basket/>} />
    
    </Routes>
    
 </AuthProvider>

    </div>
  )
}

export default App