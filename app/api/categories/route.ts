import {NextResponse} from 'next/server'; import {getDb} from '@/lib/db'; import {mockCategories} from '@/lib/mock-data';
export async function GET(){try{const [rows]:any=await getDb().query('SELECT * FROM categories ORDER BY name');return NextResponse.json(Array.isArray(rows)?rows:[])}catch{return NextResponse.json(mockCategories)}}
