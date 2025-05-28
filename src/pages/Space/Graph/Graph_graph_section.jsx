import Graph_toolbar from "./Graph_toolbar";
import { Network } from "vis-network";
import { DataSet } from "vis-data";
import { useEffect, useRef, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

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
import Graph_NewNodeInputBox from "./Graph_NewNodeInputBox";
import Graph_DeleteConfirmModal from "./Graph_DeleteConfirmModal";
import Graph_RenameNodeInput from "./Graph_RenameNodeInput";

function Graph_graph_section({
  leftWidth,
  graph,
  graphId,
  setGraph,
  spaceId,
  space_title,
  setIsCardSelected,
  setSelectedCardInfo,
}) {
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const { space_id } = useParams();
  const [activeButton, setActiveButton] = useState(null);
  const container = useRef(null);
  const networkRef = useRef(null);
  // 더미데이터
  // const nodes  = useRef(initialNodes);
  // const edges = useRef(initialEdges);
  const nodes = useRef(new DataSet([]));
  const edges = useRef(new DataSet([]));

  // 그래프 데이터 반영
  useEffect(() => {
    nodes.current = new DataSet(graph.nodes);
    edges.current = new DataSet(graph.edges);
    if (nodes.current.get().length > 0 || edges.current.get().length > 0) {
      if (container.current) {
        networkRef.current = new Network(
          container.current,
          { nodes: nodes.current, edges: edges.current },
          graphOptions
        );
      }
    }
  }, [graph]);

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
  const [deleteModalPosition, setDeleteModalPosition] = useState({
    top: 0,
    left: 0,
  });
  const [selectedNodeId, setSelectedNodeId] = useState(null); // 노드 삭제, 그룹명 수정
  const [inputValue, setInputValue] = useState(""); // 그룹명 수정
  const [inputPosition, setInputPosition] = useState({ top: 0, left: 0 }); // 그룹명 수정

  // 노드 연결 기능을 위한 상태 추가
  const [firstSelectedNode, setFirstSelectedNode] = useState(null);
  const firstSelectedNodeRef = useRef(null);

  // 노드가 선택됐을 때 카드 노드 정보 요청
  const handleNodeClick = (nodeId) => {
    const node = networkRef.current.body.nodes[nodeId];

    // 툴바가 완전히 비활성 상태이고, 노드의 그룹이 'card'인 경우에만 작동
    if (activeButton === null && node.options.group === "card") {
      axiosInstance
        .get(`/cards/${nodeId}`)
        .then((result) => {
          console.log(result.data);
          setSelectedCardInfo(result.data);
        })
        .catch((error) => {
          console.error("카드 정보를 불러오는 중 오류 발생:", error);
          setSelectedCardInfo(null); // 실패 시 초기화
        });
    }
  };

  useEffect(() => {
    if (container.current) {
      networkRef.current = new Network(
        container.current,
        { nodes: nodes.current, edges: edges.current },
        graphOptions
      );
    }
  }, [nodes, edges]);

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
            firstSelectedNodeRef,
            { firstSelectedNode },
            ({ firstSelectedNode }) => setFirstSelectedNode(firstSelectedNode),
            edges,
            nodes,
            space_id,
            graphId,
            spaceId,
            space_title,
            setGraph,
            axiosInstance
          );
          break;
        default:
          // 버튼 비활성 상태에서 노드 클릭 시 카드 정보 표시
          if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            const node = network.body.nodes[nodeId];

            if (node.options.group === "card") {
              setIsCardSelected(true);
              console.log("카드 선택됨: true");
              handleNodeClick(nodeId); // 카드 정보 요청
            } else {
              setIsCardSelected(false);
              console.log("카드 선택 안됨: false (그룹이 card 아님)");
              setSelectedCardInfo(null); // 카드 정보 초기화
            }
          } else {
            setIsCardSelected(false);
            setSelectedCardInfo(null);
            console.log("카드 선택 안됨: false (노드 없음)");
          }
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
          <Graph_NewNodeInputBox
            newNodeInputPosition={newNodeInputPosition}
            setIsCreatingNode={setIsCreatingNode}
            setNewNodeLabel={setNewNodeLabel}
            newNodeLabel={newNodeLabel}
            newNodePosition={newNodePosition}
            nodes={nodes.current}
            edges={edges.current}
            rootNodeId={space_id}
            graphId={graphId}
            spaceId={spaceId}
            setGraph={setGraph}
            space_title={space_title}
          />
        )}

        {/* 노드 삭제 확인 모달 */}
        {showDeleteModal && (
          <Graph_DeleteConfirmModal
            deleteModalPosition={deleteModalPosition}
            setShowDeleteModal={setShowDeleteModal}
            nodeToDelete={nodeToDelete}
            nodes={nodes.current}
            edges={edges.current}
            graphId={graphId}
            spaceId={spaceId}
            setGraph={setGraph}
            space_title={space_title}
          />
        )}

        {/* 이름 수정 */}
        {selectedNodeId && (
          <Graph_RenameNodeInput
            inputPosition={inputPosition}
            inputValue={inputValue}
            setInputValue={setInputValue}
            setSelectedNodeId={setSelectedNodeId}
            selectedNodeId={selectedNodeId}
            nodes={nodes.current}
            edges={edges.current}
            rootNodeId={space_id}
            graphId={graphId}
            spaceId={spaceId}
            setGraph={setGraph}
            space_title={space_title}
          />
        )}
      </div>
    </div>
  );
}

export default Graph_graph_section;
