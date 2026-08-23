export type Product = {
  id: number; name: string; slug: string; description?: string; price: number;
  compare_price?: number | null; stock: number; image_url?: string | null;
  category_id?: number | null; category_name?: string | null; is_featured?: number;
};
