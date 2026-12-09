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
import { useState, useEffect } from "react";

// 폼 제출(Form Submit)용 이벤트
import type { SubmitEvent } from "react";

const KANT_CART = "kant-cart";

function App() {
  // 장바구니 상태 (처음에 빈 배열)
  // useState 변수 타입 선언시 < > 안에 적어야 함, 초기값 빈 배열 []
  // 초기값을 함수로 줄 수도 있음
  const [cart, setCart] = useState<CartItem[]>(() => {
    // 로컬 스토리지에서 JSON 파일 데이터 로딩(실습에서 서버를 대신함)
    const savedCart = localStorage.getItem(KANT_CART);
    // 저장된 데이터가 있다면 그 json 문자열을 자바스크립트 값(배열)로 가져옴, 없다면 [] 빈 값
    return savedCart ? JSON.parse(savedCart) : [];
  });
  // 카트 내용이 변경될 때마다 특정 작업을 호출
  // useEffect(함수, 배열)
  useEffect(() => {
    // 데이터 저장, 예외 처리
    try {
      // 배열 => JSON 문자열로 변경 후 저장
      // stringify로 JS객체를 JSON문자열로 바꿈
      localStorage.setItem(KANT_CART, JSON.stringify(cart));
    } catch (error) {
      // 오류 발생 여부 확인
      // 후처리 작업
      console.warn("저장 실패", error);
    } finally {
      // 에러가 발생한다고 해도 실행가능
      // 반드시 정리하고 나가야 하는 로직
    }
  }, [cart]);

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

  // ==========================================================================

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
    setCart([]);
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
            {filtered.map((menu) => (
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
          {/* 내부 버튼 클릭 시 onSubmit {함수}의 함수 출력 */}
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
