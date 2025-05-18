import Kebab from "./Cards_Kebab";
import { useState } from "react";

function Cards(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(props.title);

  // 제목 변경 핸들러
  const handleTitleChange = (e) => {
    setNewTitle(e.target.value);
  };

  // 제목 저장 핸들러
  const saveNewTitle = () => {
    props.handleEdit(props.itemId, newTitle);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 h-full flex flex-col">
      {/* 카드 헤더 - 제목과 케밥 메뉴 */}
      <div className="flex justify-between items-center pt-2 pl-3 pb-2">
        {isEditing ? (
          <input
            className="p-1 w-full border border-gray-300 rounded-md"
            type="text"
            value={newTitle}
            onChange={handleTitleChange}
            onBlur={saveNewTitle}
            autoFocus
          />
        ) : (
          <div className="font-[700] text-[16px]">{props.title}</div>
        )}
        <Kebab
          itemId={props.itemId}
          handleDelete={props.handleDelete}
          setIsEditing={setIsEditing}
        />
      </div>

      {/* 카드 내용 - 불릿 포인트 목록 */}
      <div
        className="overflow-y-auto flex-1"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <ul className="text-[15px] font-[400] list-disc list-inside">
          {props.items.map((item, index) => (
            <li key={index} className="text-gray-700">
              {item}
            </li>
          ))}
        </ul>
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </div>
  );
}

export default Cards;
