import { useState } from "react";
import { T, NEON } from "../theme/tokens";
import { useApp } from "../context/AppContext";

export default function SignUpPage({ onNavigateToLogin, onBack }) {
  const { registerUser } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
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
    const ok = registerUser(email, password, name);
    if (ok) {
      onNavigateToLogin();
    } else {
      setError("이미 가입된 이메일입니다.");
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

        <h1 style={{ ...T.h, fontSize: 28, color: "#fff", marginBottom: 8 }}>회원가입</h1>
        <p style={{ ...T.b, fontSize: 14, color: "#ccc", marginBottom: 32 }}>
          [ZzalZzal]과 함께하세요.
        </p>

        {error && (
          <p className="mb-4 text-sm font-sans font-bold text-red-400">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-[#ccc] mb-2">이름</label>
            <input
              type="text"
              placeholder="홍길동"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
              className="focus:border-neon focus:outline-none"
            />
          </div>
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
            회원가입
          </button>
        </form>

        <p className="mt-6 text-center font-sans text-sm text-[#ccc]">
          이미 계정이 있으신가요?{" "}
          <button
            type="button"
            onClick={onNavigateToLogin}
            className="text-neon hover:underline font-bold"
          >
            로그인
          </button>
        </p>
      </div>
    </div>
  );
}
