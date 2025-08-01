import Kebab from "../../../components/Kebab";
import Cards_Info from "../Cards/Cards_Info";
import { useState } from "react";

function CardsForSharing({ card, handleDelete, handleEdit }) {
  //const [isEditing, setIsEditing] = useState(false);
  //const [newTitle, setNewTitle] = useState(card.title);
  const [isModalOpen, setIsModalOpen] = useState(false);



  // 카드 클릭 핸들러
  const handleCardClick = () => {
    if (!isEditing) {
      setIsModalOpen(true);
    }
  };

  // 모달 닫기 핸들러
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 h-full flex flex-col pb-1"
      onClick={handleCardClick}
    >
      {/* 카드 헤더 - 제목과 케밥 메뉴 */}
      <div className="flex justify-between items-start pt-2 pl-3 pb-1">
          <div className="font-[700] text-[16px] w-full break-all">{card.title}</div>
          

      </div>

      {/* 카드 내용 - 불릿 포인트 목록 */}
      <div
        className="overflow-y-auto flex-1 "
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <ul className="text-[15px] font-[400] list-disc list-outside">
          {card.cardlinks.map((cardlink, index) => (
            <li key={index} className="text-gray-700 pr-5">
              {cardlink.content}    {/*cardlink 자체가 object여서 화면 출력에 오류 있었음. (cardlink 하위항목 : cardlinkId, chatId, content)*/}
            </li>
          ))}
        </ul>
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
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

export default CardsForSharing;
