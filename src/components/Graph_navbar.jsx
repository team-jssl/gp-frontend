import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";

function Graph_navbar({ space_id, spaces }) {
  let [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  const signOutRedirect = () => {
    const clientId = "52cd73hi67cb3a86kl0e6gqgov";
    const logoutUri = "https://gp.jssl.kr/";
    //const logoutUri = "http://localhost:5173/";
    const cognitoDomain =
      "https://auth-dev.gp.jssl.kr.auth.ap-northeast-2.amazoncognito.com/";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(
      logoutUri
    )}`;
  };

  return (
    <nav className="flex items-center justify-between p-1 shadow bg-neutral-200 dark:bg-gray-900">
      <div className="flex items-start ms-3 gap-3">
        <select
          class="block px-3 py-2 text-gray-700 font-semibold bg-white border border-gray-300 rounded-md shadow-sm w-52 focus:outline-none focus:ring-primary-500 focus:border-primary-500"
          name="spaces"
          value={space_id || ""}
          onChange={(e) => navigate(`/graph/${e.target.value}`)}
        >
          {spaces.map((space) => (
            <option key={space.spaceId} value={space.spaceId}>
              {space.title}
            </option>
          ))}
        </select>

        <div 
          className="flex items-center px-3 py-2 text-gray-700 font-semibold bg-white border border-gray-300 shadow-sm transition ease-in duration-200 rounded-md hover:invert"
          onClick={()=> navigate(`/threadview/${space_id}`)}
          >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6 mr-2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
            />
          </svg>
          Thread view mode
        </div>
      </div>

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

export default Graph_navbar;
