// 0. createContext, useContext 가져오기
import { createContext, useContext } from "react";

type Customer = { name: string; grade: "일반" | "VIP" };

// 1. 컨텍스트 생성(손님의 이름 정보를 공유)
// 김칸트, 일반을 초기값으로
const CustomerContext = createContext<Customer>({
  name: "김칸트",
  grade: "일반",
});

// 2. 컨텍스트에서 값 꺼내오기
function CustomerProps() {
  const customer = useContext(CustomerContext);
  return (
    <p>
      {customer.name}님 ({customer.grade})
    </p>
  );
}

export function CustomerInfo() {
  // 로그인 유저 정보(서버에서 받았다 치고)
  const loginUser: Customer = { name: "김칸트", grade: "VIP" };
  return (
    <CustomerContext value={loginUser}>
      <CustomerProps />
    </CustomerContext>
  );
}

// 2-1. 초기값 변수 설정
const UserNameContext = createContext("손님");

function Greeting() {
  const name = useContext(UserNameContext);
  return <p>안녕하세요 {name}님</p>;
}

export function ContextExample() {
  return (
    // value ="ㅇㅇㅇ"로 초기값 주기
    <UserNameContext value="김칸트">
      <Greeting />
    </UserNameContext>
  );
}

// context가 왜 필요한지???????
