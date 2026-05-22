import { useEffect, useState, type ChangeEvent } from "react";
import Rodal from "rodal";
import "rodal/lib/rodal.css";

import {
  createCategory,
  getCategories,
  deleteCategory,
  updateProduct,
  deleteProduct
} from "./categories";

import {
  createProduct,
  getProductsByCategory
} from "./categories";

import type { Categories } from "./categoryType";
import type { Product } from "./categoryType";
import { Link, useNavigate } from "react-router-dom";

function Admin() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState<Categories[]>([]);
  const [visible, setVisible] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const navigate = useNavigate()


  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };


    function convertToBase64(
  file: File,
  callback: (base64: string) => void
) {
  const reader = new FileReader()

  reader.readAsDataURL(file)

  reader.onload = () => {
    callback(reader.result as string)
  }

  reader.onerror = (error) => {
    console.log(error)
  }
}

function handleProductImage(e: ChangeEvent<HTMLInputElement>) {
  const file = e.target.files?.[0]

  if (!file) return

  convertToBase64(file, (base64) => {
    setImgUrl(base64)
  })
  
}


  const handleEdit = (product: Product) => {
     setSelectedCategoryId(product.categoryId); 
  setEditId(product.id);
  setProductName(product.name);
  setPrice((product.price));
  setImgUrl(product.imgUrl);
  setVisible(true);
};

 const handleSaveProduct = async () => {
    if (!selectedCategoryId) return;

    if (editId) {
      await updateProduct(editId, {
        name: productName,
        price: price,
        imgUrl
      });

      setEditId(null);
    } else {
      await createProduct({
        name: productName,
        price: price,
        imgUrl,
        categoryId: selectedCategoryId
      });
    }

    const data = await getProductsByCategory(selectedCategoryId);
    setProducts(data);

    setProductName("");
    setPrice("");
    setImgUrl("");
  };

  const handleSelectCategory = async (categoryId: string) => {
  setActiveCategoryId(categoryId);

  const data = await getProductsByCategory(categoryId);
  setProducts(data);
};

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAddCategory = async () => {
    await createCategory(name);
    setName("");
    loadCategories();
  };

  const handleDeleteCategory = async (id: string) => {
    await deleteCategory(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const openModal = async (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setVisible(true);

    const data = await getProductsByCategory(categoryId);
    setProducts(data);
  };

  const closeModal = () => {
    setVisible(false);
    setSelectedCategoryId(null);

    setProductName("");
    setPrice("");
    setImgUrl("");
  };

 

   const handleDeleteProduct = async (id: string) => {
    await deleteProduct(id);

    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUser = ()=>{
    localStorage.removeItem("token")
    navigate("/")
  }

  return (
    <div >
 <nav className="flex w-[1366px] justify-between items-center bg-dark text-white px-4 py-2 mb-4  " >
                <h1>MyShop</h1>
               <div className="flex gap-2" >
                <Link to={"/orders"}><button className="btn btn-danger" >Orders</button></Link>
            <button onClick={handleUser} className="btn btn-info" >User</button>
               </div>
          </nav>

          <h1 className=" px-2">Categories</h1>
      <div  className="flex w-[240px] gap-4 justify-between px-2">
        <input className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Category"
        />

        <button onClick={handleAddCategory} className="btn btn-secondary " >
          Add
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        {categories.map((cat) => (
          <div key={cat.id} className=" px-2" style={{ display: "flex", width:"230px", justifyContent:"space-between", alignItems:"center" }}  >

            <button className="btn btn-outline-dark w-[100px] mb-2"  onClick={() => handleSelectCategory(cat.id)}>{cat.name}</button>

          <div className="flex gap-2">
              <button className="btn btn-outline-success" onClick={() => openModal(cat.id)}>
              +
            </button>

            <button className="btn btn-danger" onClick={() => handleDeleteCategory(cat.id)}>
              x
            </button>
          </div>

          </div>
        ))}
      </div>

      <hr />

      <h3>Products</h3>

      {activeCategoryId && (
  <>

    {products.length === 0 && <p>No products</p>}

   <div className="flex gap-3 flex-wrap " >
     {products.map((p) => (
      <div key={p.id} className="card w-[210px] px-2 py-2 " style={{border:"2px solid"}} >
        <img src={p.imgUrl} className="w-100 h-[220px]" style={{borderRadius:"10px"}} />
        <div>
          <h2>{p.name}</h2>
          <p>{p.price}</p>
        </div>
        <button className="btn btn-warning w-100 mb-2" onClick={()=>handleEdit(p)}>Edit</button>
        <button className="btn btn-danger w-100 " onClick={()=>handleDeleteProduct(p.id)} >Delete</button>
      </div>
    ))}
   </div>
  </>
)}

      <Rodal visible={visible} onClose={closeModal} height={300}>

        <h3>Add Product</h3>

        <input className="form-control"
          placeholder="Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />

        <input className="form-control"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* <input className="form-control"
          placeholder="Image URL"
          value={imgUrl}
          onChange={(e) => setImgUrl(e.target.value)}
        /> */}

             <input
              type="file"
              accept="image/*"
             
              onChange={handleProductImage}
              className="border border-stone-200 bg-stone-50 p-2 rounded-2xl outline-none text-stone-700"
            />

        <button
        className="btn btn-primary"
        onClick={handleSaveProduct}>
          Save
        </button>

        <button className="btn btn-danger" onClick={closeModal}>
          Close
        </button>

      </Rodal>

    </div>
  );
}

export default Admin;