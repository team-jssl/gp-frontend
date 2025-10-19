import Graph_graph_section from "./Graph_graph_section";
import Graph_info_section from "./Graph_info_section"
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { parseGraphItems } from "../Graph/parseGraphItems";
import { DataSet } from "vis-data";

function GraphForSharing({space_title}) {
  const { sharing_id } = useParams();
  const space_id = null;

  const axiosInstance = useSelector((state) => state.axiosInstance);

  const [leftWidth, setLeftWidth] = useState(50); // 왼쪽 패널 너비 (%)
  const isResizing = useRef(false);

  const [graph, setGraph] = useState([]);
  // const [parsedGraph, setParsedGraph] = useState({ nodes: [], edges: [] });

  const [graphId, setGraphId] = useState("");

  const [isCardSelected, setIsCardSelected] = useState(false);
  const [selectedCardInfo, setSelectedCardInfo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [removedCardIds, setRemovedCardIds] = useState([]);

  const nodes = useRef(new DataSet([]));
  const edges = useRef(new DataSet([]));

  // 그래프 가져오기
  useEffect(() => {
    axiosInstance
      .get(`/share/${sharing_id}/graphs`)
      .then((result) => {
        console.log("result.data:", result.data);
        console.log("result.data.items:", result.data.items);
        console.log("result.data.items.items:", result.data.items.items);
        setGraphId(result.data.graphId);

        const graphItems = Array.isArray(result.data.items) ? result.data.items : result.data.items.items;
        const parsed = parseGraphItems(
          graphItems,
          null,
          [],
          [],
          { current: 1 },
          space_title,
          sharing_id
        );
        setGraph(parsed);
        console.log(parsed);
      })
      .catch((e) => {
        console.log(e);
      });
  }, [sharing_id]);

  const handleMouseMove = (e) => {
    if (!isResizing.current) return;
    const newWidth = (e.clientX / window.innerWidth) * 100;
    setLeftWidth(Math.min(Math.max(newWidth, 20), 80)); // 최소 20%, 최대 80%
  };

  const handleMouseUp = () => {
    isResizing.current = false;
  };

  return (
    <div className="grid grid-rows-[1fr] h-full bg-gray-50">
      <div
        className="flex flex-grow"
        id="body"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* 그래프 섹션 */}
        <Graph_graph_section
          nodes={nodes}
          edges={edges}
          leftWidth={leftWidth}
          graph={graph}
          graphId={graphId}
          setGraph={setGraph}
          spaceId={space_id}
          space_title={space_title}
          setIsCardSelected={setIsCardSelected}
          setSelectedCardInfo={setSelectedCardInfo}
          removedCardIds={removedCardIds}
          setRemovedCardIds={setRemovedCardIds}
        />

        {/* 하이링크 섹션 */}
        {isCardSelected && selectedCardInfo && (
          <Graph_info_section
            leftWidth={leftWidth}
            card={selectedCardInfo}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
        )}
      </div>
    </div>
  );
}

export default GraphForSharing;
