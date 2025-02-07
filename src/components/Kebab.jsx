import React from "react";
import { useState } from "react";

function Kebab() {
  let [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="flex justify-end">

        {/* Dropdown */}
        <div className="relative">
          {/* 버튼 클릭 시 dropdownOpen 상태 변경 */}
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="relative block p-1 rounded z-5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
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
            <div className="absolute right-0 z-20 w-48 mt-2 overflow-hidden rounded-md shadow-xl bg-neutral-50">
              <p className="block px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200">이름 바꾸기</p>
              <p className="block px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200">삭제하기</p>
            </div>
          )}
        </div>
    </div>
  );
}

export default Kebab;
