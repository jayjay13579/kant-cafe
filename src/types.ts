// 타입 Type

// 상품 구분(종류) union(|) 문법
export type Category = "coffee" | "tee" | "icecream"; // 카테고리에 coffee, tee 만 있음
// category를 다른 코드(tsx)에서 가져다 쓸 수 있도록 하기 위해 export 키워드 작성, public과 유사

// 메뉴
export type Menu = {
  id: number;
  name: string;
  price: number;
  category: Category; // 앞서 정의한 type으로 지정
};

// 장바구니
export type CartItem = {
  menu: Menu;
  quantity: number;
};
