'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  UserRound,
} from 'lucide-react';
import { useCart } from '@/components/CartProvider';

type Product = {
  id: number;
  name: string;
  description?: string;
  price: number | string;
  compare_price?: number | string | null;
  stock?: number;
  image_url?: string | null;
  category_name?: string;
};

const categories = [
  { title: 'الجديد', subtitle: 'وصل حديثًا', className: 'cat-sand' },
  { title: 'الأكثر مبيعًا', subtitle: 'اختيارات العملاء', className: 'cat-olive' },
  { title: 'العروض', subtitle: 'أسعار لفترة محدودة', className: 'cat-brown' },
  { title: 'منتجات مميزة', subtitle: 'مختارة بعناية', className: 'cat-charcoal' },
];

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const { add, count } = useCart();

  useEffect(() => {
    let active = true;
    fetch('/api/products')
      .then((response) => response.json())
      .then((data) => {
        if (active) setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter((product) => !term || product.name.toLowerCase().includes(term)).slice(0, 8);
  }, [products, q]);

  return (
    <main>
      <div className="announcement">
        <span>شحن مجاني</span> للطلبات فوق 299 ر.س <span>•</span> عروض جديدة كل أسبوع
      </div>

      <header className="header">
        <div className="container nav">
          <button className="mobile-menu" aria-label="القائمة"><Menu size={21} /></button>
          <Link className="logo" href="/">متجري<span>.</span></Link>
          <nav>
            <Link href="/">الرئيسية</Link>
            <Link href="#categories">التصنيفات</Link>
            <Link href="#products">المنتجات</Link>
            <Link href="#offers">العروض</Link>
          </nav>
          <div className="actions">
            <label className="search" aria-label="البحث">
              <Search size={17} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن منتج" />
            </label>
            <button className="icon-btn" aria-label="الحساب"><UserRound size={20} /></button>
            <button className="icon-btn" aria-label="المفضلة"><Heart size={20} /></button>
            <Link className="bag" href="/cart" aria-label="السلة">
              <ShoppingBag size={21} />
              {count > 0 && <b>{count}</b>}
            </Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={14} /> مجموعة جديدة</span>
            <h1>اكتشف ما يناسبك<br /><em>بأسلوبك الخاص.</em></h1>
            <p>تجربة تسوق عصرية ومرنة، مصممة لتناسب أي نشاط تجاري وأي نوع من المنتجات.</p>
            <div className="hero-actions">
              <Link className="btn primary" href="#products">تسوق الآن <ArrowLeft size={17} /></Link>
              <Link className="secondary" href="#categories">استكشف التصنيفات</Link>
            </div>
            <div className="hero-note"><Check size={15} /> منتجات مختارة بعناية <Check size={15} /> دفع وشحن مرن</div>
          </div>
          <div className="hero-art">
            <div className="hero-frame"><span>YOUR<br /><strong>STORE</strong></span></div>
            <div className="floating-card"><Sparkles size={16} /><span>جودة تستحق التجربة</span></div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container feature-grid">
          <Feature icon={<Truck />} title="شحن سريع" text="خيارات توصيل مرنة" />
          <Feature icon={<ShieldCheck />} title="دفع آمن" text="جاهز لبوابات الدفع" />
          <Feature icon={<Heart />} title="خدمة موثوقة" text="تجربة تضع العميل أولًا" />
        </div>
      </section>

      <section id="categories" className="section categories-section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">تصفح حسب الاهتمام</span><h2>اكتشف مجموعاتنا</h2></div>
            <Link href="#products">عرض المنتجات <ChevronLeft size={15} /></Link>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link href="#products" className={`category-card ${category.className}`} key={category.title}>
                <span className="category-number">0{index + 1}</span>
                <div><small>{category.subtitle}</small><strong>{category.title}</strong><ArrowLeft size={18} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="section products-section">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">اختيارات المتجر</span><h2>{q ? 'نتائج البحث' : 'منتجات مميزة'}</h2></div>
            <span className="result-count">{products.length} منتجات</span>
          </div>
          {loading ? <div className="product-loading">جاري تحميل المنتجات...</div> : filteredProducts.length === 0 ? <div className="empty-products">لم نجد منتجات تطابق بحثك.</div> : (
            <div className="products-grid">
              {filteredProducts.map((product, index) => (
                <article className="product" key={product.id}>
                  <Link href={`/products/${product.id}`} className={`product-image product-art-${index % 4}`}>
                    {product.image_url ? <img src={product.image_url} alt={product.name} /> : <span>{String(index + 1).padStart(2, '0')}</span>}
                    {product.compare_price && <b className="tag">خصم</b>}
                    <span className="quick-view">عرض المنتج <ArrowLeft size={14} /></span>
                  </Link>
                  <div className="product-info">
                    <div><small>{product.category_name || 'منتج مميز'}</small><Link href={`/products/${product.id}`}><h3>{product.name}</h3></Link></div>
                    <div className="product-price"><strong>{Number(product.price).toFixed(0)} ر.س</strong>{product.compare_price && <del>{Number(product.compare_price).toFixed(0)}</del>}</div>
                  </div>
                  <button className="add-product" onClick={() => add(product)}>أضف للسلة</button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="offers" className="promo">
        <div className="container promo-inner">
          <div><span className="eyebrow">عرض لفترة محدودة</span><h2>لأن الأشياء الجميلة<br />تستحق سعرًا أجمل.</h2><p>صمم العروض والخصومات من لوحة الإدارة لاحقًا حسب احتياج متجرك.</p><Link className="btn primary" href="/admin">إدارة المتجر <ArrowLeft size={17} /></Link></div>
          <div className="promo-mark">-30<small>%</small></div>
        </div>
      </section>

      <section className="section reviews">
        <div className="container">
          <div className="section-head"><div><span className="eyebrow">آراء العملاء</span><h2>تجربة تستحق التكرار</h2></div></div>
          <div className="reviews-grid">
            <Review text="واجهة بسيطة وجميلة، والأهم أنها قابلة للتعديل حسب طبيعة النشاط." name="عميل المتجر" />
            <Review text="تجربة الطلب واضحة وسريعة، وهذا بالضبط ما نحتاجه في متجر إلكتروني." name="عميلة المتجر" />
            <Review text="التصميم يعطي إحساس متجر احترافي من أول زيارة." name="عميل المتجر" />
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-grid">
          <div><div className="logo">متجري<span>.</span></div><p>منصة متجر إلكتروني عامة قابلة للتخصيص حسب نشاطك وهويتك.</p></div>
          <div><h4>المتجر</h4><Link href="#products">المنتجات</Link><Link href="#categories">التصنيفات</Link><Link href="/cart">السلة</Link></div>
          <div><h4>المساعدة</h4><span>الشحن والتوصيل</span><span>الاستبدال والاسترجاع</span><span>تواصل معنا</span></div>
        </div>
        <div className="copyright">© 2026 متجري — جميع الحقوق محفوظة</div>
      </footer>
    </main>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <div className="feature">{icon}<div><strong>{title}</strong><span>{text}</span></div></div>;
}

function Review({ text, name }: { text: string; name: string }) {
  return <article className="review"><div className="stars">★★★★★</div><p>“{text}”</p><strong>{name}</strong></article>;
}
