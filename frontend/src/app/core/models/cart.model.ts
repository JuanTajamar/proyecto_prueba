export interface CartItem {
  id?: number;
  productId: number;
  product_id?: number;
  size: string;
  quantity: number;
  product_name?: string;
  product_price?: number;
  product_image?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}
