import React from "react";
import { useSelector } from "react-redux";
import { convertGraphToServerFormat } from "./convertGraphToServerFormat";
import { parseGraphItems } from "./parseGraphItems";

const Graph_RenameNodeInput = ({
  inputPosition,
  inputValue,
  setInputValue,
  setSelectedNodeId,
  selectedNodeId,
  nodes,
  edges,
  rootNodeId,
  graphId,
  spaceId,
  setGraph,
  space_title,
}) => {
  const axiosInstance = useSelector((state) => state.axiosInstance);

   // 현재 선택된 노드 정보 가져오기
  const selectedNode = selectedNodeId ? nodes.get(selectedNodeId) : null;

  // folder 타입이 아닌 경우 렌더링하지 않음
  if (!selectedNode || selectedNode.group !== "folder") {
    return null;
  }

  const handleConfirm = async () => {
    if (inputValue.trim() !== "") {
      nodes.update({ id: selectedNodeId, label: inputValue });

      const updatedGraphData = {
        graphId: graphId,
        spaceId: spaceId,
        items: convertGraphToServerFormat(nodes.get(), edges.get(), rootNodeId),
      };

      try {
        const response = await axiosInstance.patch(
          `/graphs/${graphId}`,
          updatedGraphData
        );
        const parsed = parseGraphItems(
          response.data.items,
          null,
          [],
          [],
          { current: 1 },
          space_title,
          spaceId
        );
        setGraph(parsed);
      } catch (error) {
        console.error("Error updating graph:", error);
      }
    }

    setSelectedNodeId(null);
  };

  return (
    <div
      style={{
        position: "absolute",
        top: inputPosition.top + 30,
        left: inputPosition.left + 200,
        zIndex: 10,
        background: "#FFFFFF",
        padding: "8px",
        borderRadius: "8px",
        width: "200px",
        boxShadow:
          "0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)",
      }}
    >
      <div className="relative">
        <div className="flex items-center border border-gray-900 rounded-md overflow-hidden bg-white">
          <div
            style={{
              position: "absolute",
              top: "-17px",
              left: "-17px",
              backgroundColor: "#A9A9A9",
              padding: "2px",
              borderRadius: "5px",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="#F5F5F5"
              style={{ width: "24px", height: "24px" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
              />
            </svg>
          </div>
          <input
            type="text"
            id="nodeLabel"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleConfirm();
              }
            }}
            onBlur={() => setSelectedNodeId(null)}
            autoFocus
            className="w-full p-2 text-sm outline-none"
            placeholder="이름 바꾸기"
          />
        </div>
      </div>
    </div>
  );
};

export default Graph_RenameNodeInput;
