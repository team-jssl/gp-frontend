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
        {/* 왼쪽 패널 */}
        <div className="bg-blue-200 min-w-xl" style={{ width: `${leftWidth}%` }}>
            leftpannel
          <div className="bg-white border-md"></div>
        </div>

        {/* 드래그 가능한 분할선 */}
        <div
          className="w-2 bg-neutral-200 cursor-ew-resize flex items-center justify-center"
          onMouseDown={handleMouseDown}
        >
          <div className="w-1 h-72 bg-neutral-500 rounded-lg"></div>
        </div>

        {/* 오른쪽 패널 */}
        <div className="bg-green-200 flex-grow min-w-xl">Right Panel</div>
      </div>
    </div>
  );
}

export default Graph;
