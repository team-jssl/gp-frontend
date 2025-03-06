import Kebab from "./Kebab";
import { useState } from "react";

function Home_card(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(props.txt);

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
    <div className="px-1 ml-6 " key={props.key} onClick={props.onClick}>
      <div class="relative cursor-pointer dark:text-white">
        <div class="relative bg-white dark:bg-gray-800 border-2 border-indigo-200 dark:border-gray-300 rounded-lg transition duration-300 ease-in-out hover:shadow-lg dark:hover:shadow-black/30">
          <div className="flex justify-end">
            <Kebab
              itemId={props.itemId}
              handleDelete={props.handleDelete}
              setIsEditing={setIsEditing}
            />
          </div>
          <div className="p-2">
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
              <h5 className="p-1 mt-5 mb-0 truncate">{props.txt}</h5>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home_card;
