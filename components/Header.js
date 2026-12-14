"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useShop} from "./ShopProvider";
export default function Header(){const {count}=useShop(),path=usePathname();return <header><Link href="/" className="logo" aria-label="PLUMP 홈">plump<span>®</span></Link><nav><Link href="/planner/" aria-current={path.startsWith("/planner")?"page":undefined}>FOR ONE</Link><Link href="/products/" aria-current={path.startsWith("/products")?"page":undefined}>SHOP</Link><Link href="/about/" aria-current={path==="/about/"?"page":undefined}>OUR WAY</Link></nav><Link className="bag-button" href="/cart/">BAG <span>{count}</span></Link></header>}
