import { useState } from "react";

// ON/OFF 상태, 반대로

// 초기값 initial
export function useToggle(initial = false) {
  // 처음 값으로 on 상태 설정.. hook 안의 hook????
  const [on, setOn] = useState(initial);
  // toggle 변수에 함수 저장, 기존 상태 반대로 뒤집기
  const toggle = () => setOn((prev) => !prev);

  // 상태, 함수 반환(반환 개수는 상관없음)
  return { on, toggle };
}

// // 이 부분 이해 안됨
// const { on, toggle } = useToggle();
