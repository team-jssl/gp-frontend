import Graph_toolbar from "./Graph_toolbar";
import { Network } from "vis-network";
import { DataSet } from "vis-data";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import graphOptions from "../Graph/graphOptions";
import useEnableDragZoom from "../Graph/useEnableDragZoom";

function Graph_graph_section({
  nodes,
  edges,
  leftWidth,
  graph,
  graphId,
  setGraph,
  setCards,
  spaceId,
  space_title,
  setIsCardSelected,
  setSelectedCardInfo,
  removedCardIds,
  setRemovedCardIds,
}) {
  const axiosInstance = useSelector((state) => state.axiosInstance);
  const container = useRef(null);
  const networkRef = useRef(null);
  const [activeButton, setActiveButton] = useState(null);
  const { sharing_id } = useParams();

  // 노드 연결 상태
  const [firstSelectedNode, setFirstSelectedNode] = useState(null);

  // 노드 클릭 시 카드 정보 요청
  const handleNodeClick = async (nodeId) => {
    try {
      const res = await axiosInstance.get(`/share/${sharing_id}/cards`);
      const cardsData = res.data;

      // 클릭한 노드 ID와 일치하는 카드만 선택
      const selectedCard = cardsData.find((card) => card.cardId === nodeId);

      if (selectedCard) {
        console.log("선택된 카드 정보:", selectedCard);
        setSelectedCardInfo(selectedCard);
        setIsCardSelected(true);
      } else {
        console.log("일치하는 카드 없음");
        setSelectedCardInfo(null);
        setIsCardSelected(false);
      }
    } catch (error) {
      console.error("카드 정보를 불러오는 중 오류 발생:", error);
      setSelectedCardInfo(null);
      setIsCardSelected(false);
    }
  };

  // 네트워크 초기화
  useEffect(() => {
    nodes.current = new DataSet(graph.nodes);
    edges.current = new DataSet(graph.edges);
    if (container.current && (nodes.current.get().length > 0 || edges.current.get().length > 0)) {
      networkRef.current = new Network(
        container.current,
        { nodes: nodes.current, edges: edges.current },
        graphOptions
      );
    }
  }, [graph]);

  // 노드 클릭 이벤트 핸들러
  useEffect(() => {
    const network = networkRef.current;
    if (!network) return;

    const handleClick = (params) => {
      switch (activeButton) {
        default:
          if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            const node = network.body.nodes[nodeId];

            if (node.options.group === "card") {
              setIsCardSelected(true);
              handleNodeClick(nodeId);
            } else {
              setIsCardSelected(false);
              setSelectedCardInfo(null);
            }
          } else {
            setIsCardSelected(false);
            setSelectedCardInfo(null);
          }
          break;
      }
    };

    network.on("click", handleClick);
    return () => network.off("click", handleClick);
  }, [activeButton, nodes, edges, firstSelectedNode]);

  useEnableDragZoom(networkRef, activeButton);

  return (
    <div className="bg-blue-100 p-2 rounded" style={{ width: `${leftWidth}%`, height: "100%" }}>
      <div className="bg-white rounded-md flex flex-col h-full">
        <Graph_toolbar activeButton={activeButton} setActiveButton={setActiveButton} />
        <div className="relative flex-grow" ref={container}></div>
      </div>
    </div>
  );
}

export default Graph_graph_section;
