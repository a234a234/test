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

로그인과 실제 결제는 없습니다. 장바구니는 localStorage에 저장됩니다. 상품 데이터 조회에 실패하면 오류·재시도 화면을 표시합니다. 상품 상세 정적 경로는 lib/products.js의 초기 상품 목록으로 생성하므로 새 상품 ID를 추가하면 재빌드가 필요합니다.

상품 사진은 public/assets/에 있으며 모든 페이지에서 공통 사용합니다.
