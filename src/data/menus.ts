// Menu 타입 가져오기 : { } 로 특정 타입만 가져올 때
import type { Menu } from "../lib/cafeTypes";

// 카페 메뉴 목록
export const menus: Menu[] = [
  { id: 1, name: "아메리카노", price: 3000, category: "coffee" },
  { id: 2, name: "카페라떼", price: 4500, category: "coffee" },
  { id: 3, name: "레몬티", price: 4000, category: "tee" },
];
