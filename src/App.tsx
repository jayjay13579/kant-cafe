// // useState: 값이 변경되면 화면을 갱신하는 "상태" 변수를 만드는 함수(훅) - 부분 렌더링
// // Hook : React 프로세스 중간 가로채기하는 기능 use____

// import { useState } from "react";

// export default function App() {
//   // const [변수, 변수를 변경하는 함수명] = useState(초기값);
//   const [count, setCount] = useState(0); // 선언 또는 정의

//   return (
//     <div>
//       {/* 현재 카운트 값 표시 */}
//       <h1>카운트: {count}</h1>
//       {/* 버튼 클릭시 setCount 함수로 카운트 변수 +1 증가시키기 => hook 가로채서 화면 부분갱신*/}
//       <button
//         className="rounded border px-3 py-1 hover:bg-blue-500"
//         onClick={() => setCount(count + 1)}
//       >
//         +1 증가
//       </button>
//       <button
//         className="rounded border px-3 py-1 hover:bg-amber-200 mx-1"
//         onClick={() => setCount(count - 1)}
//       >
//         -1 감소
//       </button>
//     </div>
//   );
// }

// // // 컴포넌트 : 반복되는 로직, 재사용 가능한 용도 (반드시 대문자로 시작)

// // function Menu() {
// //   return (
// //     <div>
// //       <h2>아메리카노</h2>
// //       <p>3000원</p>
// //     </div>
// //   );
// // }

// // // App도 다른 것들을 조직하여 만든 새로운 컴포넌트
// // export default function App() {
// //   return (
// //     <div>
// //       <Menu />
// //       <Menu />
// //       <Menu />
// //     </div>
// //   );
// // }

// 메뉴 데이터 가져오기
import { menus } from "./data";
// 메뉴 카드 컴포넌트
import MenuCard from "./MenuCard";
// 타입 가져오기
import type { CartItem, Menu } from "./types";
// Hook 가져오기
import { useState } from "react";

function App() {
  // 장바구니 상태 (처음에 빈 배열)
  // useState 변수 타입 선언시 < > 안에 적어야 함, 초기값 빈 배열 []
  const [cart, setCart] = useState<CartItem[]>([]);

  // FOR문으로 해보기
  function addMenu(menu: Menu) {
    setCart((prev) => {
      //결과값을 저장할 별도의 배열 선언(prev 건드리지 않는다)
      const next: CartItem[] = [];
      // 이미 담긴 메뉴인지 여부
      let found: boolean = false;
      // 기존 장바구니에서 하나씩 꺼내서 새 배열에 옮김
      for (const item of prev) {
        if (item.menu.id === menu.id) {
          // 같은 메뉴인 경우 quantity ++
          next.push({ menu: item.menu, quantity: item.quantity + 1 });
          found = true;
        } else {
          next.push(item);
        }
      }
      // for 끝까지 순회한 후 검색값이 없으면 found === false
      if (!found) {
        next.push({ menu: menu, quantity: 1 });
      }

      return next;
    });
  }

  // 메뉴카드 컴포넌트 onAdd 함수가 호출되면 자동으로 호출할 함수
  // menu parameter 동일해야함
  // 메뉴 담기 : 이전에 담긴 메뉴가 있으면 수량 +1, 없으면 새로 추가
  // function addMenu(menu: Menu) {
  //   setCart((prev) => {
  //     // 이전에 담긴 메뉴가 있는지 확인
  //     const exists = prev.some((item) => item.menu.id == menu.id);
  //     if (exists) {
  //       // 기존에 있는 메뉴. 수량만 추가, 없으면 item값으로 나옴 / qunatity키의 값이 뒤에 넣은 값으로 치환됨
  //       return prev.map((item) =>
  //         item.menu.id === menu.id
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item,
  //       );
  //     }
  //     // 처음 담은 메뉴일 경우
  //     return [...prev, { menu, quantity: 1 }];
  //   });
  // }

  // 합계 금액(total) 계산
  // const total = cart.reduce(
  //   (sum, item) => sum + item.menu.price * item.quantity,
  //   0,
  // );

  //for문으로 써보기
  // 초기값 0
  // let total: number = 0;
  // for (const item of cart) {
  //   total = total + item.menu.price * item.quantity;
  // }

  // for문 index 사용
  let total: number = 0;
  for (let i: number = 0; i < cart.length; i++) {
    const item: CartItem = cart[i];
    total += item.menu.price * item.quantity;
  }

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      {/* 상단 헤더: 가게 이름과 페이지 제목 */}
      <header className="bg-stone-900 px-6 py-5 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold tracking-widest text-amber-300">
            KANT CAFE
          </p>
          <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
        </div>
      </header>

      {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
      <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
        {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
        <div className="lg:col-span-2">
          {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
          <section className="grid gap-4 sm:grid-cols-2">
            {/* 메뉴 카드 - MenuCard 컴포넌트로 분리해서 import한 것을 호출 */}
            {/* map 함수 사용 */}
            {menus.map((menu) => (
              <MenuCard key={menu.id} menu={menu} onAdd={addMenu} />
            ))}
          </section>
        </div>
        {/* 오른쪽 1칸: 장바구니 */}
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">장바구니</h2>

          {/* 비어있을 경우 안내 문구 */}
          {/* &&일때 왼쪽 조건이 참이면 오른쪽 내용을 보여줌 */}
          {cart.length === 0 && <p>장바구니가 비어있습니다.</p>}
          {/* 삼항연산자로 쓰면 {cart.length === 0 ? <p>장바구니가 비어있습니다.</p> : null} */}

          {cart.map((item) => (
            <p key={item.menu.id}>
              {item.menu.name} x {item.quantity}
            </p>
          ))}
          {/* 빈 장바구니 안내 */}
          <p className="mt-2 text-stone-500"></p>

          {/* 합계 금액 */}
          <p className="mt-5 font-bold pt-4 border-t">합계 : {total}원</p>
        </aside>
      </main>
    </div>
  );
}

export default App;
