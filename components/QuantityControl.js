"use client";
import {useShop} from "./ShopProvider";
import {money} from "@/lib/products";
export default function QuantityControl({product}){const {cart,change,setQuantity,ready}=useShop();return <div className="quantity"><button disabled={!ready} aria-label={`${product.name} 수량 줄이기`} onClick={()=>change(product.id,-1)}>−</button><input aria-label={`${product.name} 수량`} type="number" min="1" max="99" step="1" value={cart[product.id]||1} disabled={!ready} onChange={e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1&&n<=99)setQuantity(product.id,n)}}/><button disabled={!ready||cart[product.id]>=99} aria-label={`${product.name} 수량 늘리기`} onClick={()=>change(product.id,1)}>+</button></div>}
