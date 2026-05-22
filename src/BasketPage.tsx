import { collection, deleteDoc, doc, getDocs, query, where,} from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "./firebase/firebase";
import type { BasketItem } from "./categoryType";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "./providers/authProviders";
 



function Basket() {
  const [basketItems, setBasketItems] = useState<BasketItem[]>([]);
  const [count, setCount] = useState(0)
  const {user } = useAuthContext()

  
  const navigate = useNavigate()
  useEffect(() => {
  if (user) {
    loadBasket();
  }
  }, [user]);

   const loadBasket = async () => {
const q = query(
  collection(db, "Basket"),
  where("userId", "==", user?.uid)
);

const snapshot = await getDocs(q);

  const data = snapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id
  })) as BasketItem[];

  setBasketItems(data);
};

 




async function placeOrder() {
  try {

    if (!user) {
      alert("Login qiling");
      navigate("/login");
      return;
    }

    for (const item of basketItems) {
      await deleteDoc(doc(db, "Basket", item.id));
    }

    setBasketItems([]);

    alert("Buyurtma muvaffaqiyatli qo'shildi");

  } catch (error) {
    console.log(error);
  }
}



const deleteBasketProduct = async (id: string) => {
  try {
    await deleteDoc(doc(db, "Basket", id));

    setBasketItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

  } catch (error) {
    console.log(error);
  }
};



  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-5">
        Basket
      </h1>

      <div className="flex flex-col gap-4">
        {basketItems.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-4 flex justify-between items-center"
          >
            <div className="flex gap-4">
              <img
                src={item.imgUrl}
                className="w-30 h-30 object-cover rounded"
                alt=""
              />

              <div>
                <h2 className="text-xl font-bold">
                  {item.productName}
                </h2>


                <p>
                </p>

                <p>
                  Price: {item.productPrice}
                </p>
                <button onClick={()=>setCount((prev)=>prev+1)} className="btn btn-info" >+</button><span>{item.count}</span><button className="btn btn-warning" onClick={()=>setCount((prev)=>prev-1)} >-</button>
              </div>
            </div>

            <button
              onClick={() =>
                deleteBasketProduct(item.id)
              }
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        ))} 
      </div>

      <div className="mt-10 border-t pt-5">
       

        <button className="btn btn-success mt-4"
        onClick={()=>placeOrder()
          
        }
        >
          Order
        </button>
      </div>
    </div>
  );
}

export default Basket;