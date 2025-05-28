import React from "react";
import link_icon from "../../../assets/link_icon.png";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Cards_Info from "../Cards/Cards_Info";

function Graph_info_section({ leftWidth, card, handleDelete, handleEdit }) {
  let axiosInstance = useSelector((state) => {
    return state.axiosInstance;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCardClick = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // 요약 생성/재생성 함수
  const handleGenerateSummary = () => {
    // 실제로는 여기서 API 호출 등을 통해 요약을 생성할 수 있음
    console.log("요약 생성/재생성 버튼 클릭됨");
    setShowSummary(true);
  };

  return (
    <div
      className="bg-green-200 flex-grow min-w-xl p-2"
      style={{ width: `${100 - leftWidth}%`, height: "100%" }}
    >
      <div
        className="flex flex-col bg-white rounded-md h-full"
        style={{ height: "100%" }}
      >
        {/* 지식 카드 내용 섹션 */}
        <div className="flex-grow flex flex-col">
          {/* 지식 카드 제목 */}
          <div className="px-4 pt-4 pb-2 text-xl font-extrabold">
            {card.title}
          </div>
          {/* 지식 카드 내용 컨테이너 */}
          <div className="flex-grow min-h-0 h-0 min-w-0 overflow-y-auto">
            {/* 지식 카드 섹션 */}
            <div className="flex flex-col justify-between h-full flex-grow min-h-0 min-w-0 overflow-y-auto">
              {/* 지식 카드 섹션 (위쪽) */}
              <div className="p-1 text-base break-words">
                <ul className="list-disc list-inside space-y-2">
                  {card.cardlinks.map((cardlink, index) => (
                    <li key={index}>
                      <span className="inline-flex items-center gap-2">
                        <img
                          src={link_icon}
                          alt="link icon"
                          className="w-4 h-4"
                        />
                        <span className="font-semibold">
                          {cardlink.content}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 요약 섹션 (아래쪽): 카드에 요약 존재시 보여주도록 */}
              {card.aiSummary && card.aiSummary.length > 0 && (
                <div className="bg-[#F2F7FF] rounded-md p-[20px] m-4">
                  <div className="text-[16px] font-[600]">요약</div>
                  <ul>
                    {(card.aiSummary
                      ? card.aiSummary
                          .split("\n")
                          .map((line) => line.trim())
                          .filter((line) => line)
                          .map((line) => line.replace(/^-\s*/, ""))
                      : []
                    ).map((summary, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-black mr-3">•</span>
                        <span className="text-black text-[16px] font-[400]">
                          {summary}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* 버튼 섹션 */}
          <div className="flex gap-3 justify-end items-center p-3">
            <div
              className="w-28 h-8 border border-[#ABABAB] rounded-md flex justify-center items-center hover:bg-gray-100"
              onClick={() => console.log("수정 버튼 클릭됨")}
            >
              <div
                className="text-[14px] font-[600] text-[#A6A6A6]"
                onClick={handleCardClick}
              >
                카드 보기
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 모달 */}
      {isModalOpen && (
        <Cards_Info
          card={card}
          closeModal={closeModal}
          handleDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default Graph_info_section;
