import Graph_toolbar from "./Graph_toolbar";
import vis from "vis";
import { Network } from "vis-network";
import { DataSet } from "vis-data";
import { React, useEffect, useRef, useState } from "react";
import folderIcon from "../assets/folder.png";

function Graph_graph_section(props) {
  const [activeButton, setActiveButton] = useState(null);
  const container = useRef(null);
  const networkRef = useRef(null);
  const [selectedNodeId, setSelectedNodeId] = useState(null); // 노드 삭제, 그룹명 수정
  const [inputValue, setInputValue] = useState(""); // 그룹명 수정
  const [inputPosition, setInputPosition] = useState({ top: 0, left: 0 }); // 그룹명 수정

  // 노드 연결 기능을 위한 상태 추가
  const [firstSelectedNode, setFirstSelectedNode] = useState(null);

  // 상태를 useState로 관리
  const [nodes, setNodes] = useState(
    new DataSet([
      { id: 1, label: "Node1(space)", group: "hilink" },
      {
        id: 2,
        label: "Node2 to 1(Group Node)",
        shape: "image",
        image: folderIcon,
        group: "folder",
      },
      { id: 3, label: "Node3 to 1", group: "hilink" },
      { id: 4, label: "Node4 to 1", group: "hilink" },
      { id: 5, label: "Node5 to 1", group: "hilink" },
    ])
  );

  const [edges, setEdges] = useState(
    new DataSet([
      { from: 2, to: 1 },
      { from: 3, to: 1 },
      { from: 4, to: 1 },
      { from: 5, to: 1 },
    ])
  );

  const options = {
    autoResize: true,
    interaction: { hover: false },
    nodes: {
      shape: "dot",
      size: 35,
      color: {
        border: "white",
        background: "#666666",
      },
      font: { color: "#000000" },
    },
    edges: {
      color: "lightgray",
      width: 2,
    },
    groups: {
      folder: {
        shape: "image",
        size: 35,
        shapeProperties: {
          useBorderWithImage: true,
        },
        color: {
          background: "white",
        },
        font: { color: "#000000", vadjust: -20, size: 16 },
        borderWidth: 1,
      },
      hilink: {
        shape: "box",
        borderWidth: 1,
        margin: 15,
        widthConstraint: {
          minimum: 30, // 최소 너비 설정
        },
        shapeProperties: {
          borderRadius: 10, // 모서리를 둥글게 만듦 (값이 클수록 더 둥글어짐)
        },
        color: {
          border: "white",
          background: "#D9D9D9",
        },
        font: { color: "#000000", size: 16 },
      },
    },
  };

  useEffect(() => {
    if (container.current) {
      networkRef.current = new Network(
        container.current,
        { nodes, edges },
        options
      );
    }
  }, [nodes, edges]);

  useEffect(() => {
    const network = networkRef.current;
    if (!network) return;

    const handleClick = (params) => {
      if (activeButton === "button1") {
        // 버튼 1이 활성화되어 있을 때만 실행
        const pointer = params.pointer.canvas; // 네트워크 상의 클릭 위치 좌표
        const newNodeId = nodes.length + Math.floor(Math.random() * 1000); // 새로운 nodeId를 생성
        const newNode = {
          // 새로운 노드 추가
          id: newNodeId,
          label: `New Node ${newNodeId}`,
          group: "hilink",
          x: pointer.x,
          y: pointer.y,
        };
        nodes.add(newNode); // 노드 추가
        edges.add({ from: 1, to: newNodeId }); // 새 노드를 기존 Node 1(id: 1)과 연결하는 엣지 추가
        // 상태 업데이트 필요 없음, vis-network는 내부적으로 dataset 참조 중
      }
      if (activeButton === "button2") {
        // 노드 삭제 로직
        const selectedNodeId = params.nodes[0]; // 클릭한 노드 ID
        if (selectedNodeId) {
          nodes.remove({ id: selectedNodeId }); // 노드 삭제
          const connectedEdges = edges.get({
            filter: (edge) =>
              edge.from === selectedNodeId || edge.to === selectedNodeId,
          });
          edges.remove(connectedEdges); // 관련된 엣지도 삭제
        }
      }
      if (activeButton === "button3") {
        const selectedNodeId = params.nodes[0];
        if (selectedNodeId) {
          const nodePosition = network.getPositions([selectedNodeId])[
            selectedNodeId
          ];
          const canvasPosition = network.canvasToDOM(nodePosition);

          setSelectedNodeId(selectedNodeId);
          setInputValue(nodes.get(selectedNodeId).label); // 기존 라벨 표시
          setInputPosition({
            top: canvasPosition.y + 70,
            left: canvasPosition.x - 30,
          });
        }
      }
      // 버튼4 (노드 연결) 로직 추가
      if (activeButton === "button4") {
        const clickedNodeId = params.nodes[0];

        // 선택된 노드가 있을 때만 처리
        if (clickedNodeId) {
          // 첫 번째 노드 선택 시
          if (firstSelectedNode === null) {
            setFirstSelectedNode(clickedNodeId);
            // 첫 번째 노드 시각적으로 강조 (옵션)
            network.selectNodes([clickedNodeId]);
          }
          // 두 번째 노드 선택 시
          else {
            // 같은 노드를 다시 클릭하면 선택 취소
            if (firstSelectedNode === clickedNodeId) {
              setFirstSelectedNode(null);
              network.unselectAll();
              return;
            }

            // 첫 번째 노드의 기존 모든 연결(엣지) 찾기
            const connectedEdges = edges.get({
              filter: (edge) => edge.from === firstSelectedNode,
            });

            // 기존 연결(엣지) 제거
            edges.remove(connectedEdges);

            // 새 연결 생성 (첫 번째 노드 -> 두 번째 노드)
            edges.add({ from: firstSelectedNode, to: clickedNodeId });

            // 선택 초기화
            setFirstSelectedNode(null);
            network.unselectAll();
          }
        }
      }
    };
    network.on("click", handleClick); // 네트워크에 클릭 이벤트 등록
    return () => {
      // 컴포넌트 언마운트 시 클릭 이벤트 제거 (메모리 누수 방지)
      network.off("click", handleClick);
    };
  }, [activeButton, nodes, edges, firstSelectedNode]);

  return (
    <div
      className="bg-blue-200 min-w-xl p-2"
      style={{ width: `${props.leftWidth}%`, height: "100%" }}
    >
      <div
        className="bg-white rounded-md flex flex-col h-full"
        style={{ height: "100%" }}
      >
        <Graph_toolbar
          activeButton={activeButton}
          setActiveButton={setActiveButton}
        />
        <div className="relative h-0 flex-grow" ref={container}></div>
        {/* 이름 수정 */}
        {selectedNodeId && (
          <div
            style={{
              position: "absolute",
              top: inputPosition.top,
              left: inputPosition.left,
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
