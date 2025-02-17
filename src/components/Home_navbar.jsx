import React from "react";
import { useState } from "react";
import { useAuth } from "react-oidc-context";

function Home_navbar() {
  let [dropdownOpen, setDropdownOpen] = useState(false);
  const auth = useAuth();

  const signOutRedirect = () => {
    const clientId = "52cd73hi67cb3a86kl0e6gqgov";
    const logoutUri = "https://gp.jssl.kr/";
    const cognitoDomain =
      "https://auth-dev.gp.jssl.kr.auth.ap-northeast-2.amazoncognito.com/";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(
      logoutUri
    )}`;
  };

  return (
    <nav className="p-1 shadow bg-neutral-200 dark:bg-gray-900">
      <div className="flex justify-end p-1 dark:bg-gray-900">
        {/* 버튼 클릭 시 dropdownOpen 상태 변경 */}
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="relative block bg-transparent rounded z-5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="border-2 rounded-full border-neutral-600 size-10"
          >
            <path
              fillRule="evenodd"
              d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        {/* 드롭다운 오버레이 (클릭 시 닫기) */}
        {dropdownOpen && (
          <div
            className="fixed inset-0 z-10 w-full h-full"
            onClick={() => setDropdownOpen(false)}
          ></div>
        )}
        {/* 드롭다운 메뉴 */}
        {dropdownOpen && (
          <div className="absolute z-20 mt-5 overflow-hidden rounded-md shadow-xl w-36 right-5 bg-neutral-50">
            {!auth.isAuthenticated ? (
              <p
                className="block px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                onClick={() => auth.signinRedirect()}
              >
                로그인
              </p>
            ) : (
              <>
                <p className="block px-3 py-2 m-0 text-sm text-gray-500">
                  {auth.user?.profile.email}
                </p>
                <p
                  className="block px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
                  onClick={() => auth.removeUser()}
                >
                  로그아웃
                </p>
              </>
            )}
            <p
              className="block px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
              onClick={() => signOutRedirect()}
            >
              완전히 로그아웃(버그)
            </p>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Home_navbar;
