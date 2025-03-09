import React, { useState } from "react";
import { useSelector } from "react-redux";

import axios from "axios";

function Home_spaceCreator({ onSpaceCreated }) {
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [spaceTitle, setSpaceTitle] = useState("");

  let axiosInstance = useSelector((state) => {
      return state.axiosInstance;
    });

  const handleIconClick = () => {
    setIsInputVisible(true);
  };

  const handleInputChange = (e) => {
    setSpaceTitle(e.target.value);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && spaceTitle.trim()) {
        axiosInstance
          .post("/spaces", { title: spaceTitle })
          .then((response) => {
            console.log("서버 응답:", response.data);
    
            onSpaceCreated(response.data); // 서버 응답을 활용해 저장
            
            setSpaceTitle("");
            setIsInputVisible(false);
          })
          .catch((error) => {
            console.error("Error creating space:", error);
          });
      }
  };

  return (
    <div className="flex items-center space-x-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-5 cursor-pointer"
        onClick={handleIconClick}
      >
        <path
          fillRule="evenodd"
          d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z"
          clipRule="evenodd"
        />
      </svg>

      {isInputVisible && (
        <input
          type="text"
          className="border rounded px-2 py-1"
          value={spaceTitle}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          
          autoFocus
        />
      )}
    </div>
  );
}

export default Home_spaceCreator;
