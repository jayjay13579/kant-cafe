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

// Hook 가져오기
import { useState, useEffect } from "react";

// 폼 제출(Form Submit)용 이벤트
import type { SubmitEvent } from "react";

// 메뉴 카드 컴포넌트
import MenuCard from "./components/MenuCard";

// 타입 가져오기
import type { Menu } from "./lib/cafeTypes";

// 커스텀 Hook(useCart) 가져오기
import { useCart } from "./hooks/useCart";

// menus import 처리
// import { menus } from "./data/menus";

import { CustomerInfo } from "./components/CustomerInfo";

function App() {
  // 배열아니고 객체로 받는 이유?
  const { cart, addMenu, total, clearCart } = useCart();

  // ==========================================================================
  // 서버로부터 메뉴 로딩
  const [remoteMenus, setRemoteMenus] = useState<Menu[]>([]);

  // 로딩 진행 상태(로딩중 true, 로딩 완료 false)
  const [loading, setLoding] = useState(true);

  // 오류메시지 상태, 기본값 문자열
  const [error, setError] = useState("");

  // 화면 처음 렌더링 될 때 실행
  useEffect(() => {
    // 메뉴를 불러오는 로직 : 비동기 함수 (async / await)
    async function load() {
      try {
        // 파이썬 서버에 menus.json 요청
        const res = await fetch("/api/menus.json", { cache: "no-store" });
        // 응답 코드 : 코드 200인지 확인
        if (!res.ok) throw new Error(`메뉴 요청 실패 (${res.status})`);

        // 응답받은 JSON 스트링 형식 데이터를 자바스크립트 객체 배열로 변환
        const data: Menu[] = await res.json();
        setRemoteMenus(data);
      } catch (e) {
        // 파이썬 서버에서 로딩 실패했을 경우 public 폴더에 있는 JSON 로딩
        // public 폴더 빌드 시 그대로 배포
        // 접속 경로 /public/menus.json/
        const localDB = await fetch("/menus.json", { cache: "no-store" });
        const localData: Menu[] = await localDB.json(); // json 문자열을 자바스크립트 객체 배열로 변환
        setRemoteMenus(localData);
        // setRemoteMenus(menus); // localdata 가져와줌
        // menus라는 변수에 이미 로컬 메뉴 데이터가 들어 있기 때문
        // 위의 if에서 오류 발생시 이곳으로 내려옴
        // e를 인스턴스로 만들어서 에러면 에러메시지 출력, 없으면
        setError(e instanceof Error ? e.message : "알 수 없는 오류"); //이해안됨 에러인데,,에러가 아니면?
      } finally {
        setLoding(false); // 로딩 완료
      }
    }

    // 함수 실행
    load();
  }, []);

  // ==========================================================================
  // 검색 기능

  // 메뉴 필터링을 위한 usestate import
  const [query, setQuery] = useState(""); // 초기값 null

  // 검색어가 포함된 메뉴만 필터링 처리, 양끝 공백 들어가지 않도록 trim()
  const filtered = remoteMenus.filter((menu) =>
    menu.name.includes(query.trim()),
  );
  // ==========================================================================
  // 주문 기능
  // 주문자 이름 상태 정의(초기값 빈 문자열)
  const [customer, setCustomer] = useState("");

  // 주문 폼 제출 처리 subminOrder 함수 정의
  // 이벤트 객체를 받으면 리액트가 이 이벤트를 가로채서 처리
  function submitOrder(e: SubmitEvent<HTMLFormElement>) {
    // 화면 갱신 동작 금지
    e.preventDefault();
    // 장바구니(CART)비어있을 때 아래 실행안하도록 return
    if (cart.length === 0) {
      alert("장바구니가 비어있습니다.");
      return;
    }
    // todo 백엔드서버에 데이터 전송
    // 확인 메시지 출력
    alert(`${customer}님, 주문이 완료되었습니다.`);

    // 주문 완료 후 카트 및 이름 비우기
    clearCart(); // ()없는 이유??
    setCustomer("");
  }

  //===========================================================================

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
        <div>
          <CustomerInfo />
        </div>
      </header>

      {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
      <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
        {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
        <div className="lg:col-span-2">
          {/* 검색창 : 입력값을 query 상태에 연결 */}
          {/* onChange:값을 바꿀때마다 .. 관례적으로 e 사용*/}
          <input
            className="mb-4 border border-stone-300 rounded-xl p-1 pl-2 w-full"
            placeholder="메뉴 검색"
            value={query}
            // e는 검색창, 즉 html의 element / e.target = 검색창, .value는 겁색값
            onChange={(e) => setQuery(e.target.value)}
          />

          {/* 데이터 로딩 여부 표시 */}
          {/* 로딩 결과가 트루(로딩 중)면 불러오는 중 표기 */}
          {loading && <p className="mb-3">불러오는 중 ...</p>}
          {/* 서버 중지 등 에러 상황 발생시, 메뉴 요청 실패(502) 에러 출력 */}
          {error && <p className="mb-3">{error}</p>}

          {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
          <section className="grid gap-4 sm:grid-cols-2">
            {/* 메뉴 카드 - MenuCard 컴포넌트로 분리해서 import한 것을 호출 */}
            {/* map 함수 사용 */}
            {filtered.map((menu, i) => (
              <MenuCard key={i} menu={menu} onAdd={addMenu} />
            ))}
            {/* menu 아이디가 없다면 (menu,i) */}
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
          {/* 내부 버튼 클릭 시 onSubmit {함수}의 함수 출력 */}
          {/* 장바구니 비우기 */}
          {/* 카트에 든 것이 없으면 disabled */}
          <button
            onClick={clearCart}
            disabled={cart.length === 0}
            className="cursor-pointer mt-3 text-stone-500 underline disabled:opacity-40"
          >
            장바구니 비우기
          </button>
          <form onSubmit={submitOrder}>
            {/* required로 빈 상태로 submit 못하도록 통제 */}
            <input
              className="border mt-2 mr-3 pl-2 max-w-30 border-gray-400 rounded-xl"
              placeholder="이름"
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
            />
            <button
              // 장바구니 비어있는 경우 비활성화 -> 비활성화 시 디자인 설정
              disabled={cart.length === 0}
              className="border mt-2 p-1 rounded-xl text-sm bg-black text-white disabled:opacity-50"
            >
              주문 확인
            </button>
          </form>
        </aside>
      </main>
    </div>
  );
}

export default App;
