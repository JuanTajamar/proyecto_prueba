export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  image_gallery: string[] | null;
  category_id: number;
  season_id: number;
  is_featured: boolean;
  category_name: string;
  category_slug: string;
  season_name: string;
  season_slug: string;
  sizes?: ProductSize[];
  created_at: string;
  updated_at: string;
}

export interface ProductSize {
  id: number;
  product_id: number;
  size: string;
  stock: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  meta: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
