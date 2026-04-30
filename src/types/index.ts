export interface Product {
  id: string;
  name: string;
  detail: string;
  image: string[];
  price: number;
  discount: number | undefined;
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
