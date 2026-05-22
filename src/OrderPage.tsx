import {  collection,  deleteDoc,  doc,  getDocs,} from "firebase/firestore";

import { useEffect, useState } from "react";
import { db } from "./firebase/firebase";
import type { BasketItem } from "./categoryType";
import { useAuthContext } from "./providers/authProviders";

function OrderPage() {
  const [basketItems, setBasketItems] =
    useState<BasketItem[]>([]);
    const { user } = useAuthContext();

  useEffect(() => {
    loadBasket();
  }, []);

  const loadBasket = async () => {
    const snapshot = await getDocs(
      collection(db, "Basket")
    );

    const data = snapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    })) as BasketItem[];

    setBasketItems(data);
  };

  async function placeOrder() {
    try {
      for (const item of basketItems) {
        await deleteDoc(doc(db, "Basket", item.id));
      }

      setBasketItems([]);
    } catch (error) {
      console.log(error);
    }
  }

  const deleteBasketProduct = async (
    id: string
  ) => {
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
        Orders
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
                  Price: {item.productPrice}
                </p>

                <p className="text-sm text-gray-500">
                  User: {item.userEmail}
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                deleteBasketProduct(item.id)
              }
              className="btn btn-success"
            >
              Accept
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 border-t pt-5">
        <button
          className="btn btn-danger mt-4"
          onClick={() => placeOrder()}
        >
          Reject All
        </button>
      </div>
    </div>
  );
}

export default OrderPage;