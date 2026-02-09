// In-memory data store - simulates the database with arrays

// Define interfaces inline to avoid circular imports
interface IUser {
  id: number;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  postal_code?: string;
  country?: string;
  created_at: Date;
  updated_at: Date;
}

interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  image_gallery: string[] | null;
  category_id: number;
  season_id: number;
  is_featured: boolean;
  created_at: Date;
  updated_at: Date;
}

interface IProductSize {
  id: number;
  product_id: number;
  size: string;
  stock: number;
}

interface ICategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  created_at: Date;
}

interface ISeason {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  banner_url: string | null;
  created_at: Date;
}

interface ICartItem {
  id: number;
  cart_id: number;
  product_id: number;
  size: string;
  quantity: number;
  product_name?: string;
  product_price?: number;
  product_image?: string;
}

interface IOrder {
  id: number;
  user_id: number | null;
  guest_email: string | null;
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
  created_at: Date;
  updated_at: Date;
}

interface IOrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_price: number;
  size: string;
  quantity: number;
  subtotal: number;
}

interface CartRecord {
  id: number;
  user_id: number;
  created_at: Date;
  updated_at: Date;
}

class InMemoryDB {
  users: IUser[] = [];
  categories: ICategory[] = [];
  seasons: ISeason[] = [];
  products: IProduct[] = [];
  productSizes: IProductSize[] = [];
  carts: CartRecord[] = [];
  cartItems: ICartItem[] = [];
  orders: IOrder[] = [];
  orderItems: IOrderItem[] = [];

  private nextId = {
    users: 1,
    categories: 1,
    seasons: 1,
    products: 1,
    productSizes: 1,
    carts: 1,
    cartItems: 1,
    orders: 1,
    orderItems: 1,
  };

  getNextId(table: keyof typeof this.nextId): number {
    return this.nextId[table]++;
  }

  seed() {
    // Categories
    const categories = [
      { name: 'Camisetas', slug: 't-shirts', description: 'Camisetas premium de algodón', image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=400&fit=crop' },
      { name: 'Sudaderas', slug: 'hoodies', description: 'Sudaderas con capucha de calidad superior', image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=400&fit=crop' },
      { name: 'Pantalones', slug: 'pants', description: 'Pantalones deportivos y casuales', image_url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=400&fit=crop' },
      { name: 'Chaquetas', slug: 'jackets', description: 'Chaquetas de diseño exclusivo', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=400&fit=crop' },
      { name: 'Accesorios', slug: 'accessories', description: 'Complementa tu estilo', image_url: 'https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=600&h=400&fit=crop' },
      { name: 'Zapatillas', slug: 'sneakers', description: 'Zapatillas de edición limitada', image_url: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=400&fit=crop' },
    ];
    for (const cat of categories) {
      this.categories.push({ id: this.getNextId('categories'), ...cat, created_at: new Date() });
    }

    // Seasons
    const seasons = [
      { name: 'Invierno', slug: 'winter', description: 'Colección de invierno', banner_url: 'https://images.unsplash.com/photo-1483381719261-1f79273e20e8?w=1200&h=400&fit=crop' },
      { name: 'Primavera', slug: 'spring', description: 'Colección de primavera', banner_url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=400&fit=crop' },
      { name: 'Verano', slug: 'summer', description: 'Colección de verano', banner_url: 'https://images.unsplash.com/photo-1523381140794-a1eef18a37c7?w=1200&h=400&fit=crop' },
      { name: 'Otoño', slug: 'fall', description: 'Colección de otoño', banner_url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=400&fit=crop' },
    ];
    for (const s of seasons) {
      this.seasons.push({ id: this.getNextId('seasons'), ...s, created_at: new Date() });
    }

    // Products
    const productData = [
      // Invierno (season_id=1)
      { name: 'Parka Negra Premium', description: 'Parka de plumón con acabado mate y detalles en dorado. Perfecta para el frío extremo.', price: 299.99, image_url: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=800&fit=crop', category_id: 4, season_id: 1, is_featured: true },
      { name: 'Sudadera Golden Crown', description: 'Sudadera negra de algodón premium con bordado dorado en el pecho.', price: 89.99, image_url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop', category_id: 2, season_id: 1, is_featured: true },
      { name: 'Camiseta Térmica Black', description: 'Camiseta térmica de manga larga perfecta para capas. Material de alta calidad.', price: 45.99, image_url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop', category_id: 1, season_id: 1, is_featured: false },
      { name: 'Joggers Elite Black', description: 'Pantalones jogger con ajuste cónico y detalles reflectantes dorados.', price: 79.99, image_url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=800&fit=crop', category_id: 3, season_id: 1, is_featured: false },
      { name: 'Gorro de Lana Premium', description: 'Gorro de lana merino con logo bordado. Suave y cálido.', price: 34.99, image_url: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=800&fit=crop', category_id: 5, season_id: 1, is_featured: false },
      { name: 'Bomber Jacket Gold Edition', description: 'Bomber jacket reversible con forro dorado. Diseño exclusivo y limitado.', price: 249.99, image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop', category_id: 4, season_id: 1, is_featured: true },
      // Primavera (season_id=2)
      { name: 'Camiseta Signature White', description: 'Camiseta blanca de algodón egipcio con detalles dorados en el cuello.', price: 39.99, image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop', category_id: 1, season_id: 2, is_featured: false },
      { name: 'Chaqueta Ligera Windbreaker', description: 'Chaqueta cortavientos con cremallera dorada. Perfecta para días ventosos.', price: 129.99, image_url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop', category_id: 4, season_id: 2, is_featured: true },
      { name: 'Sudadera Ligera Crema', description: 'Sudadera de peso medio en color crema con capucha ajustable.', price: 74.99, image_url: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&h=800&fit=crop', category_id: 2, season_id: 2, is_featured: false },
      { name: 'Pantalones Chinos Black', description: 'Chinos slim fit de algodón stretch. Comodidad y estilo.', price: 69.99, image_url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=800&fit=crop', category_id: 3, season_id: 2, is_featured: false },
      { name: 'Mochila Premium Canvas', description: 'Mochila de lona premium con detalles en piel y herrajes dorados.', price: 149.99, image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop', category_id: 5, season_id: 2, is_featured: false },
      { name: 'Zapatillas High-Top Black', description: 'Zapatillas altas de piel premium con suela blanca.', price: 159.99, image_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=800&fit=crop', category_id: 6, season_id: 2, is_featured: false },
      // Verano (season_id=3)
      { name: 'Camiseta Oversized Blanca', description: 'Camiseta oversize de algodón orgánico. Corte relajado y moderno.', price: 34.99, image_url: 'https://images.unsplash.com/photo-1622445275576-721325763afe?w=600&h=800&fit=crop', category_id: 1, season_id: 3, is_featured: false },
      { name: 'Zapatillas Running Gold', description: 'Zapatillas deportivas con detalles dorados. Tecnología de amortiguación avanzada.', price: 189.99, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop', category_id: 6, season_id: 3, is_featured: true },
      { name: 'Camiseta Tank Top Black', description: 'Camiseta sin mangas de corte atlético. Perfecta para entrenar.', price: 29.99, image_url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=800&fit=crop', category_id: 1, season_id: 3, is_featured: false },
      { name: 'Shorts Deportivos Elite', description: 'Shorts deportivos con tecnología de secado rápido y bolsillos con cremallera.', price: 44.99, image_url: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop', category_id: 3, season_id: 3, is_featured: false },
      { name: 'Gafas de Sol Aviador Gold', description: 'Gafas de sol estilo aviador con montura dorada y protección UV400.', price: 79.99, image_url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop', category_id: 5, season_id: 3, is_featured: true },
      { name: 'Sudadera Ligera Zip', description: 'Sudadera ligera con cremallera completa. Ideal para entrenar.', price: 64.99, image_url: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=600&h=800&fit=crop', category_id: 2, season_id: 3, is_featured: false },
      // Otoño (season_id=4)
      { name: 'Camisa Franela Premium', description: 'Camisa de franela de algodón en tonos oscuros. Perfecta para el otoño.', price: 89.99, image_url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop', category_id: 4, season_id: 4, is_featured: true },
      { name: 'Sudadera Crewneck Gold', description: 'Sudadera cuello redondo con estampado dorado. Algodón premium grueso.', price: 94.99, image_url: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&h=800&fit=crop', category_id: 2, season_id: 4, is_featured: true },
      { name: 'Pantalones Pana Negro', description: 'Pantalones de pana de corte recto. Estilo clásico renovado.', price: 84.99, image_url: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=800&fit=crop', category_id: 3, season_id: 4, is_featured: false },
      { name: 'Camiseta Manga Larga Gris', description: 'Camiseta de manga larga en algodón lavado. Acabado vintage.', price: 42.99, image_url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop', category_id: 1, season_id: 4, is_featured: false },
      { name: 'Cinturón de Cuero Gold', description: 'Cinturón de cuero genuino con hebilla dorada. Artesanal.', price: 54.99, image_url: 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=600&h=800&fit=crop', category_id: 5, season_id: 4, is_featured: false },
      { name: 'Chaqueta Vaquera Black', description: 'Chaqueta de mezclilla negra con forro acolchado. Edición limitada.', price: 119.99, image_url: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=800&fit=crop', category_id: 4, season_id: 4, is_featured: false },
    ];

    for (const p of productData) {
      const id = this.getNextId('products');
      this.products.push({
        id,
        ...p,
        image_gallery: [p.image_url, p.image_url, p.image_url],
        created_at: new Date(),
        updated_at: new Date(),
      });

      // Add sizes based on category
      let sizes: string[];
      if (p.category_id === 5) {
        sizes = ['ONE SIZE'];
      } else if (p.category_id === 6) {
        sizes = ['38', '39', '40', '41', '42', '43', '44', '45'];
      } else {
        sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
      }

      for (const size of sizes) {
        this.productSizes.push({
          id: this.getNextId('productSizes'),
          product_id: id,
          size,
          stock: Math.floor(Math.random() * 46) + 5,
        });
      }
    }

    console.log(`In-memory database seeded: ${this.categories.length} categories, ${this.seasons.length} seasons, ${this.products.length} products`);
  }
}

const db = new InMemoryDB();
db.seed();

export default db;
