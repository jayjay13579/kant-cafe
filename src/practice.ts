// // 타입 표시

// const name: string = "아메리카노";
// const price: number = 3000;
// const size: string = "tall";

// let quantity: number = 2;
// quantity = quantity + 1; // quantity = 3

// // 2. 배열 타입
// const prices: number[] = [3000, 4000];
// console.log(prices);

// // 3. 함수 매개변수의 타입, 반환 타입
// function total(price: number, quantity: number): number {
//   return price * quantity;
// }

// console.log(total(price, quantity)); // 3000 * 3 = 9000

// // 4) map : 배열에서 요소(Element)를 하나씩 꺼내서 새로운 배열 생성

// const nums: number[] = [1, 2, 3];

// // nums 배열에서 하나씩 n을 꺼내와서 *2
// const double: number[] = nums.map((n) => n * 2);

// console.log(nums, double);

// // 객체 배열
// const drinks = [
//   { name: "아메리카노", price: 3000 },
//   { name: "레몬티", price: 4000 },
// ];

// // map으로 이름만 추출 -> ["아메리카노", "레몬티"]
// const names: string[] = drinks.map((drink) => drink.name);
// console.log(names);
// const labels: string[] = drinks.map(
//   (drink) => `${drink.name} ${drink.price}원`,
// );
// console.log(names);
// console.log(labels);

// // spread syntax
// const item = { a: 1, b: 2 };
// {...item} // { a:1, b:2}

// // { a:1, b:2, b:3 } (x)
// // b키가 2개g
// // 같은 key 값이 들어오면 뒤에 들어온 값으로 치환됨

// {...item, b:3} // { a:1, b:3 }

// // 파생값 계산하기 reduce (map 반대로 여러개 배열을 하나로 => sum 등 계산에 많이 사용)
// // reduce 문법

// const scores = [10,20,30];

// // sum 초기값은 0, 최종 합계 sum이 scoreSum에 반환됨
// // const scoreSum = scores.reduce((sum, score)=>sum + score, 0);

//filter

// 성인만 필터링 하여 새 배열 생성하기

// 나이 배열 생성
const ages = [5, 12, 20, 31];

// ages 배열에서 age 하나씩 꺼내서 화살표 함수로 조건(필터)주기
// for loop를 한 줄로 대체 가능
const adults = ages.filter((age) => age >= 18);
console.log(adults); // [20, 31] 배열 반환

// 객체 배열

// 메뉴 이름에 특정 문자가 포함된 것들만 필터링하기

const menuList = [
  { name: "아메리카노", price: 3000 },
  { name: "카페 모카", price: 4000 },
  { name: "자몽티", price: 4500 },
];

// 이름에 "카"가 포함된 객체만 다시 모아 배열로 생성(m 객체. m.속성명으로 검색)
const search = menuList.filter((m) => m.name.includes("아이스크림"));

// 가려져서 나옴
// console.log(search);

// map으로 이름확인
console.log(search.map((m) => m.name));
