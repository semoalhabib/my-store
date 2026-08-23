import './globals.css';
import {CartProvider} from '@/components/CartProvider';
export const metadata={title:'متجري | متجر إلكتروني',description:'متجر إلكتروني قابل للتخصيص'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl"><body><CartProvider>{children}</CartProvider></body></html>}
