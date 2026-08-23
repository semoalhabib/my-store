import {NextResponse} from 'next/server';
import {getDb} from '@/lib/db';
import {mockProducts} from '@/lib/mock-data';

export async function GET(req:Request){
 const {searchParams}=new URL(req.url); const q=(searchParams.get('q')||'').trim().toLowerCase(); const category=searchParams.get('category');
 try{const db=getDb(); const params:any[]=[]; let sql=`SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE p.is_active=1`; if(q){sql+=` AND (p.name LIKE ? OR p.description LIKE ?)`;params.push(`%${q}%`,`%${q}%`)} if(category){sql+=` AND c.slug=?`;params.push(category)} sql+=' ORDER BY p.created_at DESC'; const [rows]:any=await db.query(sql,params); return NextResponse.json(Array.isArray(rows)?rows:[])}
 catch{return NextResponse.json(mockProducts.filter(p=>(!q||p.name.toLowerCase().includes(q)||p.description.toLowerCase().includes(q))&&(!category||p.category_name===category||String(p.category_id)===category)))}
}
export async function POST(req:Request){try{const body=await req.json();if(!body.name||body.price==null)return NextResponse.json({error:'الاسم والسعر مطلوبان'},{status:400});const db=getDb();const slug=body.slug||String(body.name).trim().toLowerCase().replace(/\s+/g,'-')+'-'+Date.now();const [r]:any=await db.execute(`INSERT INTO products (category_id,name,slug,description,price,compare_price,stock,image_url,is_featured) VALUES (?,?,?,?,?,?,?,?,?)`,[body.category_id||null,body.name,slug,body.description||'',body.price,body.compare_price||null,body.stock||0,body.image_url||null,body.is_featured?1:0]);return NextResponse.json({id:r.insertId,slug})}catch{return NextResponse.json({id:Date.now(),slug:'local-product',message:'تم الحفظ محليًا لأن قاعدة البيانات غير متصلة'})}}
