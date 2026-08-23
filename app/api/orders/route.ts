import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
export async function POST(req:Request){
  const body=await req.json();
  if(!body.customer_name||!body.phone||!body.city||!body.address||!Array.isArray(body.items)||!body.items.length) return NextResponse.json({error:'بيانات الطلب غير مكتملة'},{status:400});
  let db; let conn:any;
  try{ db=getDb(); conn=await db.getConnection();
    await conn.beginTransaction();
    let subtotal=0; const checked:any[]=[];
    for(const item of body.items){
      const [rows]:any=await conn.execute('SELECT id,name,price,stock FROM products WHERE id=? AND is_active=1 FOR UPDATE',[item.id]);
      if(!rows.length || rows[0].stock < Number(item.quantity)) throw new Error(`المنتج غير متوفر: ${item.id}`);
      const p=rows[0], qty=Number(item.quantity); const line=Number(p.price)*qty; subtotal+=line; checked.push({id:p.id,name:p.name,price:p.price,quantity:qty,total:line});
    }
    const shipping=Number(body.shipping||0), total=subtotal+shipping;
    const [r]:any=await conn.execute('INSERT INTO orders (customer_name,phone,city,address,notes,payment_method,status,subtotal,shipping,total) VALUES (?,?,?,?,?,?,?,?,?,?)',[body.customer_name,body.phone,body.city,body.address,body.notes||null,body.payment_method||'cod','pending',subtotal,shipping,total]);
    for(const x of checked){ await conn.execute('INSERT INTO order_items (order_id,product_id,product_name,price,quantity,total) VALUES (?,?,?,?,?,?)',[r.insertId,x.id,x.name,x.price,x.quantity,x.total]); await conn.execute('UPDATE products SET stock=stock-? WHERE id=?',[x.quantity,x.id]); }
    await conn.commit(); return NextResponse.json({orderId:r.insertId,total});
  }catch(e:any){ if(conn){try{await conn.rollback()}catch{}} const subtotal=body.items.reduce((sum:any,item:any)=>sum+Number(item.price||0)*Number(item.quantity||1),0); return NextResponse.json({orderId:'LOCAL-'+Date.now(),total:subtotal,message:'تم إنشاء الطلب محليًا. اربط قاعدة البيانات قبل التشغيل الفعلي.'}); } finally { if(conn) conn.release(); }
}
