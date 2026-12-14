import {initialProducts} from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";
export function generateStaticParams(){return initialProducts.map(p=>({id:p.id}))}
export async function generateMetadata({params}){const {id}=await params;return {title:(initialProducts.find(p=>p.id===id)?.name||"상품")+" | PLUMP"}}
export default async function Detail({params}){const {id}=await params;return <ProductDetail id={id}/>}
