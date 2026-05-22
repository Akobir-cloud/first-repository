import { useEffect, useState } from "react";
import { getCategories,getProductsByCategory  } from "./categories";
import type { Product,Categories,  } from "./categoryType";
import { addToBasket } from "./categories";

import "rodal/lib/rodal.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "./providers/authProviders";


function UserPage() {
  const [categories, setCategories] = useState<Categories[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
const navigate = useNavigate()
 const {user } = useAuthContext()

  const loadCategories = async () => {
  
    const data = await getCategories();
    setCategories(data);
  
  };

 

  useEffect(() => {
    loadCategories();
    
  }, []);

  const handleSelectCategory = async (categoryId: string) => {
    setActiveCategoryId(categoryId);

    const data = await getProductsByCategory(categoryId);
    setProducts(data);
  };

 const handleAdmin = async()=>{
    navigate("/login")
 }


  return (


    <div  >

      <nav className="flex w-[1366px] justify-between bg-dark text-white px-4 py-2" >
            <h1>MyShop</h1>
           <div>
            <Link to={'/basket'}> <button className="btn btn-warning"
             >Basket </button></Link>
        <button  onClick={handleAdmin} className="btn btn-info" >Admin</button>
           </div>
      </nav>
      <div >

      <h1>Categories</h1>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleSelectCategory(cat.id)}
            className="btn btn-primary"
            style={{
              background:
                activeCategoryId === cat.id ? "red" : ""
            }}
          >
            {cat.name}
          </button>
        ))}

      </div>

      <div className="flex gap-3 flex-wrap ">

        {products.map((p) => (
          <div key={p.id} className="card w-[220px] p-2">

            <img
              src={p.imgUrl}
              className="w-full h-[220px] object-cover"
            />

            <div className="mt-2">
              <h3>{p.name}</h3>
              <p>{p.price}</p>
            </div>

            <button className="btn btn-success w-100" 
              onClick={() =>
    addToBasket({
      id:p.id,
      productName: p.name,
      productPrice: p.price,
      imgUrl:p.imgUrl,
      userId: user!.uid,
      userEmail:user!.email
    })
  }>  
              Add To Basket
            </button>

          </div>
        ))}

      </div>

    </div>

    
    </div>
  );
}

export default UserPage;