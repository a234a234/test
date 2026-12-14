"use client";
import {createContext,useContext,useEffect,useState} from "react";
import {initialProducts,additionalProducts} from "@/lib/products";
import {config} from "@/lib/config";
const Context=createContext(null);
const KEY="plump-market-v1";
export function ShopProvider({children}){
 const [products,setProducts]=useState(initialProducts),[source,setSource]=useState(""),[status,setStatus]=useState("loading"),[cart,setCart]=useState({}),[ready,setReady]=useState(false),[message,setMessage]=useState("");
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved?.version===1&&saved.cart){const clean={};for(const [id,q] of Object.entries(saved.cart))if(/^[a-z-]+$/.test(id)&&Number.isInteger(q)&&q>0&&q<=99)clean[id]=q;setCart(clean)}}catch{setMessage("저장된 장바구니를 불러오지 못했습니다.")}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify({version:1,cart}))}catch{setMessage("자동 저장 실패: 새로고침하면 장바구니가 초기화될 수 있습니다.")}},[cart,ready]);
 async function refresh(signal){setStatus("loading");try{let res;try{res=await fetch(config.url+"/rest/v1/products?select=id,name,category,unit,price,tag,position&order=position.asc",{headers:{apikey:config.key},signal});if(!res.ok)throw Error();setSource("Supabase")}catch{res=await fetch("/data/products.json");setSource("기본 상품 데이터 (Supabase 연결 실패)")}if(!res.ok)throw Error();const data=await res.json();if(!Array.isArray(data)||!data.every(p=>p&&/^[a-z-]+$/.test(p.id)&&typeof p.name==="string"&&typeof p.unit==="string"&&["fruit","vegetable"].includes(p.category)&&Number.isInteger(p.price)&&p.price>=0&&(p.tag==null||typeof p.tag==="string"))||new Set(data.map(p=>p.id)).size!==data.length)throw Error();setProducts(data.length?[...data,...additionalProducts.filter(p=>!data.some(remote=>remote.id===p.id))]:[]);setStatus("success")}catch{setStatus("error")}}
 useEffect(()=>{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),10000);refresh(controller.signal);return()=>{clearTimeout(timer);controller.abort()}},[]);
 function change(id,delta){if(!ready||!products.some(p=>p.id===id))return;setCart(current=>{const q=Math.max(0,Math.min(99,(current[id]||0)+delta));const next={...current};if(q)next[id]=q;else delete next[id];return next});setMessage(delta>0?"장바구니에 담았습니다.":"수량을 변경했습니다.")}
 function setQuantity(id,q){if(!ready||!products.some(p=>p.id===id)||!Number.isInteger(q)||q<1||q>99)return;setCart(c=>({...c,[id]:q}))}
 function addBundle(entries){
  if(!ready||status!=="success"||!Array.isArray(entries)||!entries.length)return false;
  const quantities={};for(const item of entries){if(!products.some(p=>p.id===item.id)||!Number.isInteger(item.quantity)||item.quantity<1)return false;quantities[item.id]=(quantities[item.id]||0)+item.quantity;}
  if(Object.entries(quantities).some(([id,q])=>(cart[id]||0)+q>99)){setMessage("상품당 최대 99개까지 담을 수 있습니다.");return false;}
  setCart(current=>{if(Object.entries(quantities).some(([id,q])=>(current[id]||0)+q>99))return current;const next={...current};for(const [id,q] of Object.entries(quantities))next[id]=(next[id]||0)+q;return next;});setMessage("추천 바구니를 장바구니에 추가했습니다.");return true;
 }
 const items=products.filter(p=>cart[p.id]>0),subtotal=items.reduce((n,p)=>n+p.price*cart[p.id],0),shipping=subtotal>0&&subtotal<30000?3000:0,count=items.reduce((n,p)=>n+cart[p.id],0);
 return <Context.Provider value={{products,status,source,cart,ready,message,change,setQuantity,addBundle,items,subtotal,shipping,total:subtotal+shipping,count,retry:()=>refresh(AbortSignal.timeout(10000)),remove:id=>setCart(c=>{const n={...c};delete n[id];return n}),clear:()=>setCart({})}}>{children}<p className="live-message" role="status" aria-live="polite">{message}</p></Context.Provider>
}
export const useShop=()=>useContext(Context);
