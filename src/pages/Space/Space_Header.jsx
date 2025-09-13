import { useSelector } from "react-redux";
import { useState } from "react";
import Cards_create_modal from "./Cards_create_modal";

function Space_Header({ space_title, spaceId, cards, setCards }) {
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="w-full flex justify-between items-center px-3 ">
      {/* 스페이스 라벨 */}
      <div className="border border-neutral-800 rounded px-[16px] py-[5px] text-[16px] text-[#666] font-[600]">
        💻 {space_title}
      </div>

      {/* 버튼 */}
      <div
        className="bg-[#36C] hover:bg-blue-700 text-white text-[16px] font-[600] py-[5px] px-[25px] rounded"
        onClick={() => setShowModal(true)}
      >
        새 카드 생성
      </div>

      {showModal && (
        <Cards_create_modal
          spaceId={spaceId}
          axiosInstance={axiosInstance}
          onClose={() => setShowModal(false)}
          cards={cards}
          setCards={setCards}
        />
      )}
    </div>
  );
}

export default Space_Header;
