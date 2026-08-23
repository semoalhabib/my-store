export type MockProduct = {
  id:number; name:string; slug:string; description:string; price:number; compare_price:number|null; stock:number; image_url:string|null; is_featured:number; is_active:number; category_id:number; category_name:string;
};
export const mockProducts: MockProduct[] = [
 {id:1,name:'منتج تجريبي 1',slug:'demo-product-1',description:'منتج تجريبي جاهز لتجربة المتجر قبل إضافة منتجاتك الحقيقية.',price:149,compare_price:199,stock:25,image_url:null,is_featured:1,is_active:1,category_id:1,category_name:'منتجات جديدة'},
 {id:2,name:'منتج تجريبي 2',slug:'demo-product-2',description:'يمكنك تغيير الاسم والوصف والسعر والصورة لاحقًا من لوحة التحكم.',price:249,compare_price:299,stock:18,image_url:null,is_featured:1,is_active:1,category_id:2,category_name:'الأكثر مبيعًا'},
 {id:3,name:'منتج تجريبي 3',slug:'demo-product-3',description:'مثال ثالث حتى تظهر الصفحة الرئيسية بشكل واضح.',price:99,compare_price:null,stock:40,image_url:null,is_featured:0,is_active:1,category_id:4,category_name:'إلكترونيات'},
 {id:4,name:'منتج تجريبي 4',slug:'demo-product-4',description:'منتج تجريبي قابل للتخصيص.',price:329,compare_price:399,stock:12,image_url:null,is_featured:1,is_active:1,category_id:3,category_name:'العروض'}
];
export const mockCategories=[{id:1,name:'منتجات جديدة',slug:'new'},{id:2,name:'الأكثر مبيعًا',slug:'best-sellers'},{id:3,name:'العروض',slug:'offers'},{id:4,name:'إلكترونيات',slug:'electronics'}];
