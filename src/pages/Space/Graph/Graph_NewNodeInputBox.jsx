import React from "react";
import folderIcon from "../../../assets/folder.png";
import { useSelector } from "react-redux";
import { convertGraphToServerFormat } from "./convertGraphToServerFormat";
import { parseGraphItems } from "./parseGraphItems";

const Graph_NewNodeInputBox = ({
  newNodeInputPosition,
  setIsCreatingNode,
  setNewNodeLabel,
  newNodeLabel,
  newNodePosition,
  nodes,
  edges,
  rootNodeId,
  graphId,
  spaceId,
  setGraph,
  space_title,
}) => {
  const axiosInstance = useSelector((state) => state.axiosInstance);

  const handleConfirm = async () => {
    const newNodeId = nodes.length + Math.floor(Math.random() * 1000);
    const newNode = {
      id: newNodeId,
      label: newNodeLabel || `New Node ${newNodeId}`,
      group: "folder",
      shape: "image",
      image: folderIcon,
      x: newNodePosition.x,
      y: newNodePosition.y,
    };
    nodes.add(newNode);
    edges.add({ from: newNodeId, to: rootNodeId });

    const updatedGraphData = {
      graphId: graphId,
      spaceId: spaceId,
      items: convertGraphToServerFormat(nodes, edges, rootNodeId),
    };

    try {
      // Send PATCH request to the server
      const response = await axiosInstance.patch(
        `/graphs/${graphId}`,
        updatedGraphData
      );
      // Update the local graph state with the response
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
    setIsCreatingNode(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleConfirm();
    } else if (e.key === "Escape") {
      setIsCreatingNode(false);
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        top: newNodeInputPosition.top,
        left: newNodeInputPosition.left,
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
                d="M12 10.5v6m3-3H9m4.06-7.19-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"
              />
            </svg>
          </div>
          <input
            type="text"
            id="newNodeLabel"
            value={newNodeLabel}
            onChange={(e) => setNewNodeLabel(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => setIsCreatingNode(false)}
            autoFocus
            className="w-full p-2 text-sm outline-none"
            placeholder="새 노드 이름 입력"
          />
        </div>
      </div>
    </div>
  );
};

export default Graph_NewNodeInputBox;
