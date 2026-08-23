'use client';
import {createContext,useContext,useEffect,useMemo,useState} from 'react';
type Item={id:number;name:string;price:number;quantity:number;image_url?:string|null};
const C=createContext<any>(null);
export function CartProvider({children}:{children:React.ReactNode}){const [items,setItems]=useState<Item[]>([]);useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem('cart')||'[]'))}catch{}},[]);useEffect(()=>{localStorage.setItem('cart',JSON.stringify(items))},[items]); const add=(p:any)=>setItems((x)=>{const f=x.find(i=>i.id===p.id);return f?x.map(i=>i.id===p.id?{...i,quantity:i.quantity+1}:i):[...x,{id:p.id,name:p.name,price:Number(p.price),quantity:1,image_url:p.image_url}]}); const remove=(id:number)=>setItems(x=>x.filter(i=>i.id!==id)); const update=(id:number,q:number)=>setItems(x=>x.map(i=>i.id===id?{...i,quantity:Math.max(1,q)}:i)); const total=useMemo(()=>items.reduce((a,i)=>a+i.price*i.quantity,0),[items]); return <C.Provider value={{items,add,remove,update,total,count:items.reduce((a,i)=>a+i.quantity,0)}}>{children}</C.Provider>}
export const useCart=()=>useContext(C);
