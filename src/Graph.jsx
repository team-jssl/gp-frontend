import React from "react";
import Graph_navbar from "./components/Graph_navbar";
import { useState, useRef } from "react";

function Graph() {
  const [leftWidth, setLeftWidth] = useState(50); // 왼쪽 패널 너비 (%)
  const isResizing = useRef(false);

  const handleMouseDown = () => {
    isResizing.current = true;
  };

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;
    const newWidth = (e.clientX / window.innerWidth) * 100;
    setLeftWidth(Math.min(Math.max(newWidth, 20), 80)); // 최소 20%, 최대 80%
  };

  const handleMouseUp = () => {
    isResizing.current = false;
  };

  return (
    <div
      className="flex flex-col bg-gray-50"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div className="header">
        <Graph_navbar></Graph_navbar>
      </div>

      <div
        className="flex flex-grow w-screen select-none"
        id="body"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* 그래프 섹션 */}
        <div
          className="bg-blue-200 min-w-xl p-2"
          style={{ width: `${leftWidth}%`, height: "100%" }}
        >
          <div
            className="bg-white rounded-md "
            style={{ height: "100%" }}
          ></div>
        </div>

        {/* 구분 섹션 */}
        <div
          className="w-2 bg-neutral-200 cursor-ew-resize flex items-center justify-center"
          onMouseDown={handleMouseDown}
        >
          <div className="w-1 h-72 bg-neutral-500 rounded-lg"></div>
        </div>

        {/* 하이링크 섹션 */}
        <div className="bg-green-200 flex-grow min-w-xl p-2">
          <div
            className="flex flex-col bg-white rounded-md"
            style={{ height: "100%" }}
          >
            {/* 선택창 */}
            <div className="px-5 py-4 bg-amber-200">
              <select
                className="block px-3 py-2 w-full text-gray-700 font-semibold bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                name="spaces"
              >
                <option value="">하이링크 선택</option>
                <option value="Space1">하이링크1</option>
                <option value="Space2">하이링크2</option>
                <option value="Space3">하이링크3</option>
              </select>
            </div>

            {/* 하이링크 내용 */}
            <div className="bg-fuchsia-200 flex-grow flex flex-col">
              {/* 하이링크 제목 */}
              <div className="bg-lime-400 m-3 p-3 text-xl text-">하이링크 제목</div>

              {/* 구분선 */}
              <div className="border-t"></div>

              {/* 하이링크 내용 */}
              <div>
                <div>
                    <div>하이라이트 제목</div>
                    <div>하이라이트 내용</div>
                </div>

                <div>
                    <div>AI 요약 제목</div>
                    <div>Ai 요약 내용</div>
                </div>

                <div>
                    <div>메모 제목</div>
                    <div>메모 내용</div>
                </div>

              </div>
              
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Graph;
