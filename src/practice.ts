// 타입 표시

const name: string = "아메리카노";
const price: number = 3000;
const size: string = "tall";

let quantity: number = 2;
quantity = quantity + 1; // quantity = 3

// 2. 배열 타입
const prices: number[] = [3000, 4000];
console.log(prices);

// 3. 함수 매개변수의 타입, 반환 타입
function total(price: number, quantity: number): number {
  return price * quantity;
}

console.log(total(price, quantity)); // 3000 * 3 = 9000

// 4) map : 배열에서 요소(Element)를 하나씩 꺼내서 새로운 배열 생성

const nums: number[] = [1, 2, 3];

// nums 배열에서 하나씩 n을 꺼내와서 *2
const double: number[] = nums.map((n) => n * 2);

console.log(nums, double);

// 객체 배열
const drinks = [
  { name: "아메리카노", price: 3000 },
  { name: "레몬티", price: 4000 },
];

// map으로 이름만 추출 -> ["아메리카노", "레몬티"]
const names: string[] = drinks.map((drink) => drink.name);
console.log(names);
const labels: string[] = drinks.map(
  (drink) => `${drink.name} ${drink.price}원`,
);
console.log(names);
console.log(labels);

// spread syntax
const item = { a: 1, b: 2 };
{...item} // { a:1, b:2}

// { a:1, b:2, b:3 } (x)
// b키가 2개
// 같은 key 값이 들어오면 뒤에 들어온 값으로 치환됨

{...item, b:3} // { a:1, b:3 }


// 파생값 계산하기 reduce (map 반대로 여러개 배열을 하나로 => sum 등 계산에 많이 사용)
// reduce 문법

const scores = [10,20,30];

// sum 초기값은 0, 최종 합계 sum이 scoreSum에 반환됨
const scoreSum = scores.reduce((sum, score)=>sum + score, 0);

