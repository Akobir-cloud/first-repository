export type Categories = {
    name:string,
    id:string
}

export type Product = {
  id: string;
  name: string;
  price: string;
  imgUrl: string;
  categoryId: string;
};

export type BasketItem = {
  id: string;
  productName: string;
  productPrice: number;
  imgUrl:string;
  userId:string;
  count:number;
  userEmail:string;
};

export type Admin={
  id:string
  login:string
  password:string
}

export type Messages = {
  id:string
  text:string
  userId:string|null
}