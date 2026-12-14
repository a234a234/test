export const ingredientGuides = {
 apple:{reason:"한 개 단위로 담아 과일을 필요한 만큼 준비하기 좋아요.",uses:["아침에 씻어서 간단한 과일로", "얇게 썰어 채소 샐러드에"]},
 orange:{reason:"개별 구매가 가능해 간식용 과일 수량을 조절하기 좋아요.",uses:["식후 과일 간식으로", "과육을 떼어 샐러드에"]},
 banana:{reason:"송이 단위라 여러 날 나누어 먹는 아침용으로 골랐어요.",uses:["아침 과일로", "집에 있는 요거트와 함께"]},
 grape:{reason:"팩으로 담아 씻은 뒤 필요한 만큼 덜어 먹기 좋아요.",uses:["씻어서 과일 간식으로", "샐러드에 조금씩 곁들이기"]},
 strawberry:{reason:"간식과 아침에 함께 활용할 수 있는 팩 과일이에요.",uses:["먹기 직전에 씻어 간식으로", "집에 있는 요거트에 곁들이기"]},
 avocado:{reason:"토스트와 채소 요리에 나누어 활용하기 좋아요.",uses:["집에 있는 빵에 곁들이기", "샐러드에 썰어 넣기"]},
 carrot:{reason:"샐러드와 볶음에 같은 재료를 나눠 사용할 수 있어요.",uses:["가늘게 썰어 샐러드로", "다른 채소와 함께 볶기"]},
 broccoli:{reason:"하나를 나눠 데침 요리와 볶음에 함께 활용하기 좋아요.",uses:["소량씩 데쳐 곁들이기", "당근이나 감자와 함께 볶기"]},
 cucumber:{reason:"개별 단위로 구매해 생채소와 무침에 활용하기 좋아요.",uses:["씻어 썰어서 생채소로", "집에 있는 양념으로 가벼운 무침"]},
 potato:{reason:"봉 단위 상품 한 개를 여러 요리에 나누어 쓰는 구성이에요.",uses:["삶거나 구워 곁들이기", "남은 채소와 함께 볶기"]},
 corn:{reason:"개별 구매가 가능해 간식으로 먹을 수량을 맞추기 좋아요.",uses:["익혀서 간식으로", "익힌 알갱이를 샐러드에"]},
 tomato:{reason:"샐러드와 익힌 요리에 나누어 쓰기 좋은 팩 상품이에요.",uses:["씻어 잘라 샐러드로", "다른 채소와 함께 익혀 먹기"]}
};
export const deliveryFee = subtotal => subtotal > 0 && subtotal < 30000 ? 3000 : 0;
export function planCost(items){const subtotal=items.reduce((sum,item)=>sum+item.price*item.quantity,0);return {subtotal,shipping:deliveryFee(subtotal),total:subtotal+deliveryFee(subtotal)}}
const fruitOrder=["apple","orange","banana","avocado","grape","strawberry"];
const vegetableOrder=["carrot","cucumber","broccoli","potato","tomato","corn"];
export function recommendBasket(products,{budget,days,excluded}){
 const eligible=products.filter(p=>!excluded.includes(p.id)&&p.price>0);
 const ranked=category=>eligible.filter(p=>p.category===category).sort((a,b)=>{const order=category==="fruit"?fruitOrder:vegetableOrder;const rank=p=>order.includes(p.id)?order.indexOf(p.id):100;return rank(a)-rank(b)||a.price-b.price});
 const fruit=ranked("fruit"),vegetables=ranked("vegetable");
 const candidates=[...fruit.slice(0,1),...vegetables.slice(0,2),...fruit.slice(1),...vegetables.slice(2)];
 const target=days<=2?3:days<=3?4:5;
 const items=[];
 for(const product of candidates){if(items.length>=target)break;const next=[...items,{...product,quantity:1}];if(planCost(next).total<=budget)items.push({...product,quantity:1})}
 // If the preferred fruit did not fit, consider affordable alternatives before leaving the basket empty.
 if(!items.length){const cheapest=[...eligible].sort((a,b)=>a.price-b.price).find(p=>planCost([{...p,quantity:1}]).total<=budget);if(cheapest)items.push({...cheapest,quantity:1})}
 return items;
}
export function replacementOptions(products,items,currentId,excluded,budget){const current=items.find(p=>p.id===currentId);if(!current)return [];return products.filter(p=>p.category===current.category&&!excluded.includes(p.id)&&!items.some(item=>item.id===p.id)&&p.price>0&&planCost(items.map(item=>item.id===currentId?{...p,quantity:current.quantity}:item)).total<=budget)}
