import React, { useState } from "react";
import link_icon from "../../../assets/link_icon.png";
import Cards_Info_edit from "./Cards_Info_edit";
import Cards_delete_modal from "./Cards_delete_modal";
import { useSelector } from "react-redux";

function Cards_Info({ card, closeModal, handleDelete, updateCard }) {
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const [isEditMode, setIsEditMode] = useState(false);
  const [references, setReferences] = useState(card.cardlinks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiSummary, setAiSummary] = useState(card.aiSummary);

  if (isEditMode) {
    return (
      <Cards_Info_edit
        card={card}
        references={references}
        setReferences={setReferences}
        closeModal={closeModal}
        exitEditMode={() => setIsEditMode(false)}
        updateCard={updateCard}
      />
    );
  }

  // 요약 삭제 핸들러
  const deleteSummary = () => {
    axiosInstance
      .delete(`/cards/${card.cardId}/aiSummary`)
      .then((result) => {
        setAiSummary("");
        updateCard({ ...card, aiSummary: "" });
        console.log(result.data);
      })
      .catch((e) => console.log(e));
  };


  // 요약 재생성 핸들러
  const regenerateSummary = () => {
    axiosInstance
      .put(`/cards/${card.cardId}/aiSummary`, { _update: true })
      .then((result) => {
        setAiSummary(result.data.aiSummary);
        updateCard({ ...card, aiSummary: result.data.aiSummary });
      })
      .catch((e) => console.log(e));
  };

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
                  // onClick={() => {
                  //   axiosInstance
                  //     .delete(`/cards/${card.cardId}/aiSummary`)
                  //     .then((result) => {
                  //       setAiSummary("");
                  //       console.log(result.data);
                  //     })
                  //     .catch((e) => console.log(e));
                  // }}
                  onClick={deleteSummary}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M15.0002 5L14.3327 15.0107C14.2743 15.8875 14.2451 16.3259 14.0557 16.6583C13.889 16.951 13.6375 17.1863 13.3344 17.3332C12.9902 17.5 12.5507 17.5 11.672 17.5H8.3283C7.44955 17.5 7.01018 17.5 6.6659 17.3332C6.3628 17.1863 6.11132 16.951 5.9446 16.6583C5.75522 16.3259 5.726 15.8875 5.66755 15.0107L5.00016 5M3.3335 5H16.6668M13.3335 5L13.108 4.32339C12.8894 3.66771 12.7801 3.33987 12.5774 3.09748C12.3984 2.88344 12.1686 2.71777 11.9089 2.61565C11.6148 2.5 11.2693 2.5 10.5782 2.5H9.42216C8.731 2.5 8.3855 2.5 8.09142 2.61565C7.83176 2.71777 7.6019 2.88344 7.4229 3.09748C7.2202 3.33987 7.11093 3.66771 6.89236 4.32339L6.66683 5M11.6668 8.33333V14.1667M8.3335 8.33333V14.1667"
                      stroke="#717171"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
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
              <ul className="p-0 m-0 px-3 list-none space-y-2">
                {references.map((reference, index) => (
                  <li key={index} className="flex items-start gap-2">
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

          {/* ✅ 모달 푸터 - 고정 위치 */}
          <div className="flex justify-between pt-2">
            <div
              className="flex w-[120px] h-[30px] px-[20px] justify-center items-center border-[1px] border-[#D10000] rounded-[8px] cursor-pointer"
              onClick={(event) => {
                event.stopPropagation();
                setIsModalOpen(true);
              }}
            >
              <div className="text-[14px] text-[#D10000] font-[600]">
                카드 삭제
              </div>
            </div>

            <div className="flex gap-[10px]">
              <div
                className="flex w-[120px] h-[30px] px-[20px] justify-center items-center border-[1px] border-[#ABABAB] rounded-[8px] cursor-pointer"
                // onClick={() => {
                //   axiosInstance
                //     .put(`/cards/${card.cardId}/aiSummary`, { _update: true })
                //     .then((result) => {
                //       setAiSummary(result.data.aiSummary);
                //       console.log(result.data);
                //     })
                //     .catch((e) => console.log(e));
                // }}
                onClick={regenerateSummary}
              >
                <div className="text-[14px] text-[#A6A6A6] hover:text-gray-600 font-[600]">
                  요약 재생성
                </div>
              </div>

              <div
                className="flex w-[120px] h-[30px] px-[20px] justify-center items-center border-[1px] border-[#ABABAB] rounded-[8px] cursor-pointer"
                onClick={() => setIsEditMode(true)}
              >
                <div className="text-[14px] text-[#A6A6A6] hover:text-gray-600 font-[600]">
                  수정
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <Cards_delete_modal
          closeModal={() => setIsModalOpen(false)}
          handleDelete={handleDelete}
          cardId={card.cardId}
        />
      )}
    </>
  );
}

export default Cards_Info;
