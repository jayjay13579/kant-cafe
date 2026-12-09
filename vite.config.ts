import react from "@vitejs/plugin-react";

//tailwind css 플러그인 추가
import tailwindcss from "@tailwindcss/vite";

import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // 중간 다리 역할
      // python 서버로 요청할 주소
      // /api라고만 하면 뒤의 주소를 찾아감
      //127은 로컬 호스트(내 컴터), 8000은 파이썬 서버 찾는 포트 번호
      "/api": "http://127.0.0.1:8000",
    },
  },
});
