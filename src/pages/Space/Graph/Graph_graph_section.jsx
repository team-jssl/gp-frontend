import Graph_toolbar from "./Graph_toolbar";
import { Network } from "vis-network";
import { DataSet } from "vis-data";
import { useEffect, useRef, useState } from "react";

import { parseGraphItems } from "./parseGraphItems";
import graphOptions from "./graphOptions";
import { initialNodes, initialEdges } from "./initialGraphData";
import {
  handleClickAddNode,
  handleClickDeleteNode,
  handleClickRenameNode,
  handleClickConnectNode,
} from "./graphEventHandlers";
import useEnableDragZoom from "./useEnableDragZoom";

function Graph_graph_section({ leftWidth, graph }) {
  const [activeButton, setActiveButton] = useState(null);
  const container = useRef(null);
  const networkRef = useRef(null);

  // 버튼1: 추가
  const [isCreatingNode, setIsCreatingNode] = useState(false);
  const [newNodeLabel, setNewNodeLabel] = useState("");
  const [newNodeInputPosition, setNewNodeInputPosition] = useState({
    top: 0,
    left: 0,
  });
  const [newNodePosition, setNewNodePosition] = useState({ x: 0, y: 0 });

  // 버튼2: 삭제
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [nodeToDelete, setNodeToDelete] = useState(null);
  const [deleteModalPosition, setDeleteModalPosition] = useState({top: 0, left: 0,});

  const [selectedNodeId, setSelectedNodeId] = useState(null); // 노드 삭제, 그룹명 수정
  const [inputValue, setInputValue] = useState(""); // 그룹명 수정
  const [inputPosition, setInputPosition] = useState({ top: 0, left: 0 }); // 그룹명 수정

  // 노드 연결 기능을 위한 상태 추가
  const [firstSelectedNode, setFirstSelectedNode] = useState(null);

  // 더미데이터
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  useEffect(() => {
    if (container.current) {
      networkRef.current = new Network(
        container.current,
        { nodes, edges },
        graphOptions
      );
    }
  }, [nodes, edges]);

  // useEffect(() => {
  //   const network = networkRef.current;
  //   if (!network) return;

  //   // button5가 활성화된 경우에만 드래그 및 줌 기능 활성화
  //   if (activeButton === "button5") {
  //     network.setOptions({
  //       interaction: {
  //         dragNodes: true,
  //         dragView: true,
  //         zoomView: true,
  //       },
  //     });
  //   } else {
  //     network.setOptions({
  //       interaction: {
  //         dragNodes: false,
  //         dragView: false,
  //         zoomView: false,
  //       },
  //     });
  //   }
  // }, [activeButton]);

  useEffect(() => {
    const network = networkRef.current;
    if (!network) return;

    const handleClick = (params) => {
      const setStateFns = {
        setNewNodeInputPosition,
        setIsCreatingNode,
        setNewNodePosition,
        setNewNodeLabel,
        setNodeToDelete,
        setShowDeleteModal,
        setDeleteModalPosition,
        setSelectedNodeId,
        setInputValue,
        setInputPosition,
      };

      switch (activeButton) {
        case "button1":
          handleClickAddNode(params, network, setStateFns);
          break;
        case "button2":
          handleClickDeleteNode(params, network, setStateFns);
          break;
        case "button3":
          handleClickRenameNode(params, network, setStateFns, nodes);
          break;
        case "button4":
          handleClickConnectNode(
            params,
            network,
            { firstSelectedNode },
            ({ firstSelectedNode }) => setFirstSelectedNode(firstSelectedNode),
            edges
          );
          break;
        default:
          break;
      }
    };

    network.on("click", handleClick);
    return () => {
      network.off("click", handleClick);
    };
  }, [activeButton, nodes, edges, firstSelectedNode]);

  useEnableDragZoom(networkRef, activeButton);
  
  return (
    <div
      className="bg-blue-200 p-2"
      style={{ width: `${leftWidth}%`, height: "100%" }}
    >
      <div
        className="bg-white rounded-md flex flex-col h-full"
        style={{ height: "100%" }}
      >
        <Graph_toolbar
          activeButton={activeButton}
          setActiveButton={setActiveButton}
        />
        <div className="relative flex-grow" ref={container}></div>

        {/* 새 노드 생성을 위한 새로운 input box (button1) */}
        {isCreatingNode && (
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
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      // 새 노드 생성
                      const newNodeId =
                        nodes.length + Math.floor(Math.random() * 1000);
                      const newNode = {
                        id: newNodeId,
                        label: newNodeLabel || `New Node ${newNodeId}`, // 입력값이 없으면 기본값 사용
                        group: "hilink",
                        x: newNodePosition.x,
                        y: newNodePosition.y,
                      };
                      nodes.add(newNode);
                      edges.add({ from: 1, to: newNodeId });
                      setIsCreatingNode(false);
                    } else if (e.key === "Escape") {
                      // ESC 키를 누르면 취소
                      setIsCreatingNode(false);
                    }
                  }}
                  onBlur={() => setIsCreatingNode(false)}
                  autoFocus
                  className="w-full p-2 text-sm outline-none"
                  placeholder="새 노드 이름 입력"
                />
              </div>
            </div>
          </div>
        )}

        {/* 노드 삭제 확인 모달 */}
        {showDeleteModal && (
          <>
            {/* 모달 외부 클릭 감지를 위한 오버레이 */}
            <div
              className="fixed inset-0 bg-transparent z-30"
              onClick={() => setShowDeleteModal(false)}
            ></div>

            {/* 삭제 확인 모달 */}
            <div
              className="absolute z-40 bg-[#F7F7F7] rounded-[10px] w-[270px] border border-[#E6E6E6] shadow-[1px_1px_3px_0_rgba(0,0,0,0.25)]"
              style={{
                top: deleteModalPosition.top,
                left: deleteModalPosition.left,
              }}
            >
              <p className="text-center mt-3 text-[20px] font-normal text-black">
                그룹을 <span className="text-[#E90000]">삭제</span>하시겠습니까?
              </p>

              <div className="grid grid-cols-2">
                <div
                  className="py-2 px-4 bg-neutral-200 text-black text-center text-[20px] font-normal rounded-bl-md hover:bg-neutral-400"
                  onClick={() => setShowDeleteModal(false)}
                >
                  취소
                </div>
                <div
                  className="py-2 px-4 bg-neutral-300 text-red-500 text-center text-[20px] font-normal rounded-br-md hover:bg-neutral-400"
                  onClick={() => {
                    // 노드 및 관련 엣지 삭제
                    if (nodeToDelete) {
                      nodes.remove({ id: nodeToDelete });
                      const connectedEdges = edges.get({
                        filter: (edge) =>
                          edge.from === nodeToDelete ||
                          edge.to === nodeToDelete,
                      });
                      edges.remove(connectedEdges);
                    }
                    setShowDeleteModal(false);
                  }}
                >
                  삭제
                </div>
              </div>
            </div>
          </>
        )}

        {/* 이름 수정 */}
        {selectedNodeId && (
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
                      nodes.update({ id: selectedNodeId, label: inputValue });
                      setSelectedNodeId(null);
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
        )}
      </div>
    </div>
  );
}

export default Graph_graph_section;
