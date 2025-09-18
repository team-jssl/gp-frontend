import React from "react";
import Graph_graph_section from "./Graph_graph_section";
import Graph_info_section from "./Graph_info_section";
import Graph_agent_querybar from "./Graph_agent_querybar";
import { useState, useRef, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { parseGraphItems } from "./parseGraphItems";
import { DataSet } from "vis-data";

function Graph() {
  // 작업용 space_id !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  //const space_id = "43479d53-292f-4ca9-9a00-8560ad077317";

  const { space_id } = useParams();

  const location = useLocation();
  const space_title = location.state?.title;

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

  const [newGraph, setNewGraph] = useState([])

  const nodes = useRef(new DataSet([]));
  const edges = useRef(new DataSet([]));

  // 그래프 가져오기
  useEffect(() => {
    axiosInstance
      .get(`/graphs?spaceId=${space_id}`)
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
          space_id
        );
        setGraph(parsed);
        console.log(parsed);
      })
      .catch((e) => {
        console.log(e);
      });
  }, [space_id]);

  useEffect(() => {

    console.log("newGraph:", newGraph);

    const graphItems = Array.isArray(newGraph) ? newGraph : newGraph.items;
    const parsed = parseGraphItems(
      graphItems,
      null,
      [],
      [],
      { current: 1 },
      space_title,
      space_id
    );
    setGraph(parsed);


  }, [newGraph])


  const handleMouseMove = (e) => {
    if (!isResizing.current) return;
    const newWidth = (e.clientX / window.innerWidth) * 100;
    setLeftWidth(Math.min(Math.max(newWidth, 20), 80)); // 최소 20%, 최대 80%
  };

  const handleMouseUp = () => {
    isResizing.current = false;
  };

  const handleDeleteCard = async (cardId) => {
    try {
      await axiosInstance.delete(`/cards/${cardId}`);
      console.log("카드 삭제 완료");

      setRemovedCardIds((prev) => [...prev, cardId]);
    } catch (e) {
      console.error("카드 삭제 실패:", e);
    }
  };

  const handleEditCard = (cardId, newTitle) => {
    const patchData = { title: newTitle };
    axiosInstance
      .patch(`/cards/${cardId}`, patchData)
      .then(() => {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.cardId === cardId ? { ...card, title: newTitle } : card
          )
        );
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="grid grid-rows-[1fr] h-full bg-gray-50">
      <div
        className="flex flex-grow relative"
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
            handleDelete={handleDeleteCard}
            handleEdit={handleEditCard}
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
          />
        )}

        <Graph_agent_querybar
          axiosInstance={axiosInstance}
          spaceId={space_id}
          setGraph={setNewGraph}
        />

      </div>
    </div>
  );
}

export default Graph;
