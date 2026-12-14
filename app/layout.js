import "./globals.css";
import {ShopProvider} from "@/components/ShopProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata={title:"PLUMP — 맛있는 쪽으로.",description:"과일과 채소를 고르고 장바구니에 담는 PLUMP 마켓"};
export default function Layout({children}){return <html lang="ko"><body><ShopProvider><a className="skip" href="#content">본문 바로가기</a><Header/><main id="content">{children}</main><Footer/></ShopProvider></body></html>}
