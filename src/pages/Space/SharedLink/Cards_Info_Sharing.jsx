import React, { useState } from "react";
import link_icon from "../../../assets/link_icon.png";

import { useSelector } from "react-redux";

function Cards_Info_Sharing({ card, closeModal, handleDelete }) {
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const [references, setReferences] = useState(card.cardlinks);
  const [aiSummary, setAiSummary] = useState(card.aiSummary);

  return (
    <>
      {/* 배경 오버레이 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={closeModal}
      ></div>

      {/* 모달 창 */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="bg-white p-[30px] flex flex-col gap-[18px] rounded-lg shadow-xl max-w-2xl w-full max-h-[70vh] h-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 모달 헤더 */}
          <div className="flex justify-between items-center">
            <div className="text-[20px] font-[700] text-black">
              {card.title}
            </div>
            <div
              onClick={closeModal}
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
          </div>

          {/* ✅ 요약 + 레퍼런스 전체를 감싸는 스크롤 영역 */}
          <div className="flex flex-col gap-[18px] overflow-y-auto flex-grow pr-2">
            {/* 요약 내용 */}
            <div className="flex flex-col gap-[12px] bg-[#E1E9F6] rounded p-[20px]">
              <div className="flex justify-between items-center">
                <div className="text-[16px] font-[600] text-black">요약</div>
                <div
                  className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  onClick={() => {
                    axiosInstance
                      .delete(`/cards/${card.cardId}/aiSummary`)
                      .then((result) => {
                        setAiSummary("");
                        console.log(result.data);
                      })
                      .catch((e) => console.log(e));
                  }}
                ></div>
              </div>
              <ul className="p-0 m-0 px-3 list-none">
                {(aiSummary
                  ? aiSummary
                      .split("\n")
                      .map((line) => line.trim())
                      .filter((line) => line)
                      .map((line) => line.replace(/^-\s*/, ""))
                  : []
                ).map((summary, index) => (
                  <li key={index} className="flex items-start ">
                    <span className="text-black mr-3">•</span>
                    <span className="text-black text-[16px] font-[400]">
                      {summary}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 레퍼런스 내용 */}
            <div className="flex flex-col gap-[12px] p-[20px]">
              <ul className="p-0 m-0 px-3 list-none">
                {references.map((reference, index) => (
                  <li key={index} className="inline-flex items-start gap-2">
                    <img
                      src={link_icon}
                      alt="link icon"
                      className="w-4 h-4 mt-1"
                    />
                    <span className="text-black text-[16px] font-[400] leading-normal">
                      {reference.content}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards_Info_Sharing;
