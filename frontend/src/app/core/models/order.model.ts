export interface Order {
  id: number;
  user_id: number | null;
  status: string;
  total_amount: number;
  shipping_first_name: string;
  shipping_last_name: string;
  shipping_address1: string;
  shipping_address2: string | null;
  shipping_city: string;
  shipping_postal: string;
  shipping_country: string;
  payment_last_four: string;
  payment_status: string;
  items?: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  product_name: string;
  product_price: number;
  size: string;
  quantity: number;
  subtotal: number;
}

export interface CreateOrderRequest {
  guestEmail?: string;
  items: { productId: number; size: string; quantity: number }[];
  shipping: {
    firstName: string;
    lastName: string;
    address1: string;
    address2?: string;
    city: string;
    postalCode: string;
    country: string;
  };
  payment: {
    cardLastFour: string;
  };
}
