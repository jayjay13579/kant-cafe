// useState, useEffect 가져오기
import { useState, useEffect } from "react";

// CartItem, Menu 필요한 타입들 가져오기
import type { CartItem, Menu } from "../lib/cafeTypes";

// context에서 사용할 타입
export type CartStore = {
  cart: CartItem[];
  total: number;
  addMenu: (menu: Menu) => void;
  clearCart: () => void;
};

const KANT_CART: string = "kant-cart";

// 데이터 가져오기 함수
function loadCart(): CartItem[] {
  const savedCart = localStorage.getItem(KANT_CART);
  // 파일이 있으면 JSON에서 객체로 변환.. .json이랑 뭔차이??
  // 없으면 빈 배열 리
  return savedCart ? JSON.parse(savedCart) : [];
}

// 장바구니 커스텀 훅 생성

export function useCart(): CartStore {
  // 초기값으로 함수 호출, 장바구니 상태 초기화
  const [cart, setCart] = useState<CartItem[]>(() => loadCart());

  // 카트 변경시 저장, file write 하기
  useEffect(() => {
    try {
      // 배열 객체 json으로 바꾸기 => 저장(웹 브라우저의 저장공간(Sandbox)영역)
      // KANT_CART에 저장된 "kant-cart"라는 이름으로 뒤의 값 저장
      localStorage.setItem(KANT_CART, JSON.stringify(cart));
    } catch (e) {
      console.warn("저장 실패", e);
    }
  }, [cart]);

  // 메뉴 추가 기능
  function addMenu(menu: Menu) {
    setCart((prev) => {
      // 이전에 담긴 메뉴가 있는지 확인
      const exists = prev.some((item) => item.menu.id == menu.id);
      if (exists) {
        // 기존에 있는 메뉴. 수량만 추가, 없으면 item값으로 나옴 / qunatity키의 값이 뒤에 넣은 값으로 치환됨
        return prev.map((item) =>
          item.menu.id === menu.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // 처음 담은 메뉴일 경우
      return [...prev, { menu, quantity: 1 }];
    });
  }

  // 장바구니에서 비우기 기능
  function clearCart() {
    // 빈 배열로 교체
    setCart([]);
  }

  // 합계 금액(total) 계산 (reduce 활용)
  // reduce 구조 복습 헷갈림 하나의 값을 왜 2개 인자로??어떻게?
  const total = cart.reduce(
    (sum, item) => sum + item.menu.price * item.quantity,
    0,
  );

  // 필요한 정보들 밖에서 쓸 수 있도록 return 해주기
  // 밖에서 반환된 객체를 const 변수로 받아서 활용 가능
  return { cart, addMenu, total, clearCart };
}
