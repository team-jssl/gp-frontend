import React from "react";
import Graph_navbar from "./components/Graph_navbar";
import Graph_graph_section from "./components/Graph_graph_section";
import Graph_hilink_section from "./components/Graph_hilink_section";
import { useState, useRef } from "react";
import { useParams } from "react-router-dom";

function Graph() {
  const { space_id } = useParams();
  console.log("space_id: " + space_id);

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
      className="grid grid-rows-[auto_1fr] bg-gray-50"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div className="header">
        <Graph_navbar></Graph_navbar>
      </div>

      <div
        className="flex flex-grow"
        id="body"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* 그래프 섹션 */}
        <Graph_graph_section leftWidth={leftWidth} />

        {/* 구분 섹션 */}
        <div
          className="w-2 bg-neutral-200 cursor-ew-resize flex items-center justify-center"
          onMouseDown={handleMouseDown}
        >
          <div className="w-1 h-72 bg-neutral-500 rounded-lg"></div>
        </div>

        {/* 하이링크 섹션 */}
        <Graph_hilink_section leftWidth={leftWidth} />
      </div>
    </div>
  );
}

export default Graph;
