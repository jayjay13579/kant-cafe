// 메뉴 카드 컴포넌트(Component)
import type { Menu } from "../lib/cafeTypes";

// // useState Hook 가져오기 (버튼을 위해)
// import { useState } from "react";

// 이 컴포넌트가 받는 props 정의
type Props = {
  // 메뉴 정보
  menu: Menu;
  // 담기 버튼 클릭하면 App에게 알릴 함수
  onAdd: (menu: Menu) => void; // void - return 값 없음 /  on - 할 때 마다
};

// default : .tsx에 얘만 단독으로 있음
export default function MenuCard({ menu, onAdd }: Props) {
  // 카트에 담을 개수 count
  // const [count, setCount] = useState(0);

  // 카드 디자인 (tsx 확장자일떄 JSX 문법: 자바스크립트 XML 문법 사용 가능)
  return (
    <article className="rounded-2xl bg-white p-5 shadow-sm">
      {/* 메뉴 그림 */}
      <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
        {menu.category === "coffee" ? "☕" : "🍵"}
      </div>
      {/* 메뉴 이름과 가격 */}
      {/* 선언한 변수를 중괄호 안에 넣어 사용 가능 */}
      <h2 className="text-xl font-bold">{menu.name}</h2>
      <p className="mt-2 text-stone-500">{menu.price.toLocaleString()}원</p>
      {/* 담기 버튼 클릭하면 onAdd 함수를 호철 (파라미터는 메뉴정보)*/}
      <button
        className="cursor-pointer mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
        onClick={() => onAdd(menu)}
      >
        담기
      </button>
    </article>
  );
}
