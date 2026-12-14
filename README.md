# PLUMP — 과일·채소 장바구니

Next.js App Router / React / Supabase로 만든 장보기 프로젝트입니다.

## 실행

npm install
npm run dev

프로덕션 확인: npm run build. 정적 빌드 결과는 out/입니다.

## 과제 요구사항

| 요구사항 | 구현 |
| --- | --- |
| 3개 이상 라우트 | /, /products/, /products/[id]/, /cart/, /about/ |
| 재사용 컴포넌트 및 props | Header, Footer, ProductCard(product), QuantityControl(product), ProductDetail(id), EmptyState(title, description, children) |
| 상태 관리 | ShopProvider의 Context와 useState로 상품·장바구니·로딩·오류 상태 공유, Catalog에서 검색·필터·정렬 상태 관리 |
| 데이터 조회 | Supabase products 테이블을 fetch로 조회, 상품 상세와 가격에도 동일 데이터 사용 |
| 로딩·빈 데이터 | LoadingState, 등록 상품 없음, 검색 결과 없음, 빈 장바구니, 오류 및 재시도 |
| 배포 | Vercel에서 npm install / npm run build / out 디렉토리 배포 |

## 데이터와 보안

lib/config.js에는 브라우저 공개용 Publishable key만 포함됩니다. 상품 조회는 Supabase RLS 읽기 전용 정책을 사용합니다. 비밀키와 service_role은 사용하지 않습니다. SQL 초기화는 supabase-setup.sql을 참고하세요.

로그인과 실제 결제는 없습니다. 장바구니는 localStorage에 저장됩니다. Supabase 조회 실패 시 `/data/products.json`으로 전환하고, 두 데이터 소스가 모두 실패하면 오류·재시도 화면을 표시합니다. 상품 상세 정적 경로는 lib/products.js의 초기 상품 목록으로 생성하므로 새 상품 ID를 추가하면 재빌드가 필요합니다.

상품 사진은 public/assets/에 있으며 모든 페이지에서 공통 사용합니다.

## 1인 장보기 추천

- `/planner/`: 예산(배송비 포함), 활용 기간, 제외 재료를 기준으로 규칙 기반 바구니 추천
- `lib/planner.js`: 추천 구성, 비용 계산, 예산 내 같은 분류 재료 교체, 재료 활용 안내
- `components/BasketPlanner.js`: 입력 폼, 추천 상품, 교체 선택, 금액 요약, 활용 방법
- `ShopProvider.addBundle`: 기존 장바구니에 추천 구성 일괄 추가 (상품당 99개 제한)
- 추천 기간은 활용 계획의 기준이며 완전한 식단이나 섭취량 보장은 아닙니다. 포장 단위·실제 소비량에 따라 조절해야 합니다.
- 프로덕션 빌드와 실제 로컬 서버에서 Chrome 자동 통합 테스트 19개를 통과했습니다.

## 상품 확장

기존 12개에 레몬·키위·서양배·블루베리·양파·양송이버섯·고구마·양배추를 추가해 총 20개를 제공합니다. Supabase가 기존 12개를 반환하면 `additionalProducts`의 추가 상품을 합칩니다. 서버가 같은 ID를 반환하면 서버 값을 우선합니다. 서버의 빈 목록은 그대로 빈 상태로 표시합니다. 사진 출처와 라이선스는 소개 페이지 및 `lib/image-credits.json`에 있습니다.

## 실제 서버 통합 테스트

Windows의 Google Chrome과 Node.js를 사용합니다. 별도 테스트 패키지는 필요하지 않습니다.

```powershell
npm run build
npm start
```

서버 주소: http://127.0.0.1:3010
다른 터미널에서 실행합니다.

```powershell
npm run test:integration
```

Chrome을 headless로 실행해 실제 HTTP 서비스와 React 화면을 조작합니다. 정상·지연·빈 데이터·실패 응답은 브라우저에서 제어하고, 마지막에는 응답 가로채기 없이 실제 데이터 연결을 확인합니다. 원격 데이터베이스는 변경하지 않습니다. 결과는 `integration-results.json`에 기록합니다.

2026-12-14 실행 결과: 19개 통과, 0개 실패. 실제 Supabase 연결은 실패하여 기본 JSON으로 전환됐습니다. 실제 결제·주문 전송 및 원격 배포는 이번 테스트 범위에 포함되지 않습니다.
