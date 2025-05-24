import React from "react";
import { useState } from "react";
import Cards_delete_modal from "./Cards_delete_modal";
import { useSelector } from "react-redux";

function Cards_Kebab({cardId, handleDelete, setIsEditing }) {

  let [dropdownOpen, setDropdownOpen] = useState(false);
  let [isModalOpen, setIsModalOpen] = useState(false); // 모달 상태 추가

  // redux에서 axiosInstance 가져다가 쓰기
//   let axiosInstance = useSelector((state) => {
//     return state.axiosInstance;
//   });

  return (
    <div className="flex justify-end">
      {/* Dropdown */}
      <div className="relative">
        {/* 버튼 클릭 시 dropdownOpen 상태 변경 */}
        <button
          onClick={(event) => {
            event.stopPropagation(); // 클릭 이벤트 전파 방지
            setDropdownOpen(!dropdownOpen);
          }}
          className="relative block p-1 bg-transparent rounded z-5 "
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
            onClick={(event) => {
              event.stopPropagation();
              setDropdownOpen(false)}}
          ></div>
        )}
        {/* 드롭다운 메뉴 */}
        {dropdownOpen && (
          <div className="absolute right-0 z-20 w-48 mt-2 overflow-hidden rounded-md shadow-xl bg-neutral-50">
            <p
              className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
              // redux axiosInstance test code
              //onClick={()=>{axiosInstance.get("/threads").then((result) => {console.log(result.data);}).catch((e) => {console.log(e);});}}
              onClick={(event) => {
                event.stopPropagation();
                setIsEditing(true); // 제목 편집 모드 활성화
                setDropdownOpen(false);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="mr-2 size-5"
              >
                <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
              </svg>
              이름 바꾸기
            </p>
            <p
              className="flex items-center px-3 py-2 m-0 text-sm text-gray-800 hover:bg-gray-200"
              onClick={(event) => {
                event.stopPropagation();
                setIsModalOpen(true); // 모달 열기
                setDropdownOpen(false); // 드롭다운 닫기
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="mr-2 size-5"
              >
                <path
                  fill-rule="evenodd"
                  d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                  clip-rule="evenodd"
                />
              </svg>
              삭제하기
            </p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <Cards_delete_modal
          closeModal={() => setIsModalOpen(false)}
          handleDelete={handleDelete}
          cardId={cardId}
        />
      )}
    </div>
  );
}

export default Cards_Kebab;
