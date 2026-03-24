import { useState } from "react";
import { T, NEON } from "../theme/tokens";
import { useApp } from "../context/AppContext";

export default function LoginPage({ onSuccess, onNavigateToSignUp, onBack }) {
  const { loginUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const inputStyle = {
    width: "100%",
    background: "#111",
    border: "1px solid #2a2a2a",
    color: "#fff",
    padding: "14px 18px",
    borderRadius: 8,
    ...T.b,
    fontSize: 14,
    fontFamily: "'Pretendard Variable', Pretendard, sans-serif",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const ok = loginUser(email, password);
    if (ok) {
      onSuccess();
    } else {
      setError("가입되지 않은 이메일이거나 비밀번호가 틀립니다");
    }
  };

  return (
    <div className="bg-black min-h-screen font-sans flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-[400px]">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#ccc] hover:text-neon transition-colors mb-8 font-sans text-sm"
        >
          ← 돌아가기
        </button>

        <h1 style={{ ...T.h, fontSize: 28, color: "#fff", marginBottom: 8 }}>로그인</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#ccc", marginBottom: 32 }}>
          [ZzalZzal]에 오신 것을 환영합니다.
        </p>

        {error && (
          <p className="mb-4 text-sm font-sans font-bold text-red-400">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-[#ccc] mb-2">이메일</label>
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
              className="focus:border-neon focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#ccc] mb-2">비밀번호</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={inputStyle}
              className="focus:border-neon focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-lg font-sans font-bold text-base cursor-pointer transition-all border-none"
            style={{
              background: NEON,
              color: "#000",
              letterSpacing: "0.06em",
            }}
          >
            로그인
          </button>
        </form>

        <p className="mt-6 text-center font-sans text-sm text-[#ccc]">
          계정이 없으신가요?{" "}
          <button
            type="button"
            onClick={onNavigateToSignUp}
            className="text-neon hover:underline font-bold"
          >
            회원가입
          </button>
        </p>
      </div>
    </div>
  );
}
