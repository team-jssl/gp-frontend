import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Home_querybar({ onThreadCreated }) {
  const [threadTitle, setThreadTitle] = useState("");
  const navigate = useNavigate();
  let axiosInstance = useSelector((state) => {
    return state.axiosInstance;
  });

  const handleInputChange = (e) => {
    setThreadTitle(e.target.value);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && threadTitle.trim()) {
      axiosInstance
        .post("/threads", { _initialChat: threadTitle })
        .then((response) => {
          console.log("서버 응답:", response.data);
          onThreadCreated(response.data); // 서버 응답을 활용해 저장
          setThreadTitle("");

          // 페이지 이동 및 채팅 내용 전달
          navigate(`/threadview/${response.data.spaceId}`, {
            state: { initialChat: threadTitle },
          });
        })
        .catch((error) => {
          console.error("Error creating thread:", error);
        });
    }
  };

  const handleClick = () => {
    if (threadTitle.trim()) {
      axiosInstance
        .post("/threads", { _initialChat: threadTitle })
        .then((response) => {
          console.log("서버 응답:", response.data);
          onThreadCreated(response.data); // 서버 응답을 활용해 저장
          setThreadTitle("");
          // 페이지 이동 및 채팅 내용 전달
          navigate(`/threadview/${response.data.spaceId}`, {
            state: { initialChat: threadTitle },
          }); // Navigate after thread creation
        })
        .catch((error) => {
          console.error("Error creating thread:", error);
        });
    }
  };

  return (
    <div class="relative max-w-5xl mx-auto mt-20 mb-20">
      <input
        class="w-full py-2 px-4 border bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2"
        type="search"
        placeholder="탐색할 키워드 혹은 질문을 입력하세요."
        value={threadTitle}
        onChange={handleInputChange}
        onKeyDown={handleKeyPress}
        autoFocus
      />
      <button
        className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-700 bg-gray-100 border border-gray-300 rounded-r-md hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-400"
        onClick={handleClick}
      >
        <svg
          class="h-5 w-5"
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M14.795 13.408l5.204 5.204a1 1 0 01-1.414 1.414l-5.204-5.204a7.5 7.5 0 111.414-1.414zM8.5 14A5.5 5.5 0 103 8.5 5.506 5.506 0 008.5 14z"
          />
        </svg>
      </button>
    </div>
  );
}

export default Home_querybar;
