import Kebab from "./Cards_Kebab";
import Cards_Info from "./Cards_Info";
import { useEffect, useState } from "react";

function Cards({ card, handleDelete, handleEdit, updateCard }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(card.title);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // card가 바뀔 때마다 newTitle을 동기화
  useEffect(() => {
    setNewTitle(card.title);
  }, [card.title]);

  // 제목 변경 핸들러
  const handleTitleChange = (e) => {
    setNewTitle(e.target.value);
  };

  // 제목 저장 핸들러
  const saveNewTitle = () => {
    handleEdit(card.cardId, newTitle);
    setIsEditing(false);
  };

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
        {isEditing ? (
          <input
            className="p-1 w-full border border-gray-300 rounded-md"
            type="text"
            value={newTitle}
            onChange={handleTitleChange}
            onBlur={saveNewTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.currentTarget.blur(); // Enter → blur 발생 → 저장됨
              }
              if (e.key === "Escape") {
                setNewTitle(card.title); // 원래 제목으로 복구
                setIsEditing(false); // 편집 모드 종료
              }
            }}
            onClick={(e) => e.stopPropagation()}
            autoFocus
          />
        ) : (
          <div className="font-[700] text-[16px] w-full break-all">
            {card.title}
          </div>
        )}
        <div onClick={(e) => e.stopPropagation()}>
          <Kebab
            cardId={card.cardId}
            handleDelete={handleDelete}
            setIsEditing={setIsEditing}
          />
        </div>
      </div>

      {/* 카드 내용 - 불릿 포인트 목록 */}
      <div
        className="overflow-y-auto flex-1 "
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <ul className="text-[15px] font-[400] list-disc list-outside">
          {card.cardlinks.map((cardlink, index) => (
            <li key={index} className="text-gray-700 pr-5">
              {cardlink.content}{" "}
              {/*cardlink 자체가 object여서 화면 출력에 오류 있었음. (cardlink 하위항목 : cardlinkId, chatId, content)*/}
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
          updateCard={updateCard}
        />
      )}
    </div>
  );
}

export default Cards;
