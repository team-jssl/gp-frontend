import { useAuth } from "react-oidc-context";

function Introduce_hero() {
  const auth = useAuth();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden z-40">
      <div className="bg">
        <ul className="fireflies">
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
        </ul>
      </div>
      <div className="text-center space-y-12 font-bold text-black">
        <div className="text-[80px]">
          지식을
          <div className="relative inline-grid grid-cols-1 grid-rows-1 gap-12 overflow-hidden ml-5">
            <span className="animate-word col-span-full row-span-full">
              Ask
            </span>
            <span className="animate-word-delay-2 col-span-full row-span-full">
              Summary
            </span>
            <span className="animate-word-delay-1 col-span-full row-span-full">
              Share
            </span>
          </div>
        </div>

        <div className="text-[20px] text-black">
          AI 자동정리 에이전트 기반 자동 정리 시스템을 통한
          <br />
          손쉬운 지식 정리, 학습 그리고 공유
        </div>

        <div className="relative inline-flex group">
          <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#1796da] via-[#78f6ff] to-[#8d12ff] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
          <div
            title="Get quote now"
            className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            role="button"
            onClick={() => auth.signinRedirect()}
          >
            지금 시작하기
          </div>
        </div>
      </div>
    </div>
  );
}

export default Introduce_hero;
