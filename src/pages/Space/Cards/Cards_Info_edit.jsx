import React from "react";
import link_icon from "../../../assets/link_icon.png";
import { useState } from "react";
import { useSelector } from "react-redux";

function Cards_Info_edit({
  card,
  references,
  setReferences,
  closeModal,
  exitEditMode,
  updateCard,
}) {
  const axiosInstance = useSelector((state) => state.axiosInstance);

  const [tempReferences, setTempReferences] = useState([...references]);
  const [deletedIds, setDeletedIds] = useState([]);

  const handleDeleteReference = (indexToDelete) => {
    const target = tempReferences[indexToDelete];
    const newReferences = tempReferences.filter(
      (_, idx) => idx !== indexToDelete
    );
    setTempReferences(newReferences);

    // 삭제할 ID 기억
    if (target.cardlinkId) {
      setDeletedIds((prev) => [...prev, target.cardlinkId]);
    }
  };

  const handleSave = async () => {
    const deletedReferences = references.filter(
      (ref) =>
        !tempReferences.find((tempRef) => tempRef.cardlinkId === ref.cardlinkId)
    );
    try {
      // 삭제 요청 처리
      await Promise.all(
        deletedReferences.map((ref) =>
          axiosInstance.delete(
            `/cards/${card.cardId}/cardlinks/${ref.cardlinkId}`
          )
        )
      );
      setReferences(tempReferences); // 실제 상태에 반영
      updateCard({ ...card, cardlinks: tempReferences }); // 부모 상태 반영
      exitEditMode();
    } catch (err) {
      console.error("삭제 실패:", err);
    }
  };

  return (
    <div>
      {/* 배경 오버레이 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={closeModal}
      ></div>

      {/* 모달 창 */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="bg-white p-[30px] flex flex-col justify-between gap-[18px] rounded-lg shadow-xl max-w-2xl w-full max-h-[60vh] h-full overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-[18px] overflow-y-auto ">
            {/* 모달 헤더 */}
            <div className="flex justify-between items-center ">
              <div className="text-[20px] font-[700] text-black">
                {card.title}
              </div>
              <div
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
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

            {/* 레퍼런스 내용 */}
            <div className="flex flex-col overflow-y-auto max-h-[60vh]">
              <ul className="list-none p-1">
                {tempReferences.map((reference, index) => (
                  <li
                    key={index}
                    className="relative flex items-start justify-between p-2 hover:bg-blue-100 cursor-pointer rounded "
                  >
                    {/* 왼쪽: 점 + 링크 + 텍스트 */}
                    <div className="flex items-start gap-2 pr-16">
                      <img
                        src={link_icon}
                        alt="link icon"
                        className="w-4 h-4 mt-1"
                      />
                      <span className="text-black text-[16px] font-[400] leading-normal">
                        {reference.content}
                      </span>
                    </div>

                    {/* 오른쪽: 삭제 아이콘 */}
                    <div
                      className="absolute right-2 top-1/2 -translate-y-1/2  text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                      onClick={() => handleDeleteReference(index)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M15.0002 5L14.3327 15.0107C14.2743 15.8875 14.2451 16.3259 14.0557 16.6583C13.889 16.951 13.6375 17.1863 13.3344 17.3332C12.9902 17.5 12.5507 17.5 11.672 17.5H8.3283C7.44955 17.5 7.01018 17.5 6.6659 17.3332C6.3628 17.1863 6.11132 16.951 5.9446 16.6583C5.75522 16.3259 5.726 15.8875 5.66755 15.0107L5.00016 5M3.3335 5H16.6668M13.3335 5L13.108 4.32339C12.8894 3.66771 12.7801 3.33987 12.5774 3.09748C12.3984 2.88344 12.1686 2.71777 11.9089 2.61565C11.6148 2.5 11.2693 2.5 10.5782 2.5H9.42216C8.731 2.5 8.3855 2.5 8.09142 2.61565C7.83176 2.71777 7.6019 2.88344 7.4229 3.09748C7.2202 3.33987 7.11093 3.66771 6.89236 4.32339L6.66683 5M11.6668 8.33333V14.1667M8.3335 8.33333V14.1667"
                          stroke="#717171"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 모달 푸터 */}
          <div className="flex justify-end gap-[10px]">
            <div
              className="flex w-[120px] h-[30px] px-[20px] justify-center items-center border-[1px] border-[#D10000] rounded-[8px]"
              onClick={exitEditMode}
            >
              <div className="text-[14px] text-[#D10000] font-[600] ">취소</div>
            </div>

            {/* 요약 재생성 버튼 */}
            <div
              className="flex w-[120px] h-[30px] px-[20px] justify-center items-center border-[1px] border-[#ABABAB] rounded-[8px] "
              onClick={exitEditMode}
            >
              <div
                className="text-[14px] text-[#A6A6A6] hover:text-gray-600 font-[600] "
                onClick={handleSave}
              >
                완료
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards_Info_edit;
