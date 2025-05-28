import React from "react";
import Graph_graph_section from "./Graph_graph_section";
import Graph_info_section from "./Graph_info_section";
import { useState, useRef, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { parseGraphItems } from "./parseGraphItems";
import { DataSet } from "vis-data";

function Graph() {
  const { space_id } = useParams();
  const tempSpaceId = "43479d53-292f-4ca9-9a00-8560ad077317";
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

  const nodes = useRef(new DataSet([]));
  const edges = useRef(new DataSet([]));

  //작업용 그래프 patch
  // const patchGraph = {
  //   graphId: "fc6e13ad-38ad-11f0-9692-0688493d6c91",
  //   spaceId: "43479d53-292f-4ca9-9a00-8560ad077317",
  //   items: [
  //     {
  //       type: "group",
  //       name: "Layer3: Network",
  //       items: [
  //         {
  //           type: "group",
  //           name: "IP",
  //           items: [
  //             {
  //               type: "card",
  //               name: "NAT",
  //               cardId: "2eb20a08-aa07-4118-b637-3250e775ad5b",
  //             },
  //             {
  //               type: "card",
  //               name: "사설 IP",
  //               cardId: "0cc29f36-0251-460b-b43a-2282a6600391",
  //             },
  //             {
  //               type: "card",
  //               name: "공인 IP",
  //               cardId: "91b925f5-ad97-4d7e-b499-dd6a2514c339",
  //             },
  //           ],
  //         },
  //       ],
  //     },
  //     {
  //       type: "group",
  //       name: "Layer4: Transport",
  //       items: [
  //         {
  //           type: "card",
  //           name: "UDP",
  //           cardId: "caf9c234-2552-4ba7-aaff-325ff2d74640",
  //         },
  //         {
  //           type: "card",
  //           name: "TCP",
  //           cardId: "854ff1df-9ef3-4366-8280-cb5f18309f2e",
  //         },
  //       ],
  //     },
  //   ],
  // };

  // useEffect(() => {
  //   axiosInstance
  //     .patch(`/graphs/fc6e13ad-38ad-11f0-9692-0688493d6c91`, patchGraph)
  //     .then((result) => {
  //       setGraph(result.data);
  //       console.log(result.data);
  //     })
  //     .catch((e) => {
  //       console.log(e);
  //     });
  // }, []);

  // 작업용 임시 카드
  // const cardTitles = ["NAT", "사설 IP", "공인 IP", "UDP", "TCP"];
  // for (const title of cardTitles) {
  //   axiosInstance
  //     .post("/cards", { "spaceId": tempSpaceId, "title": title })
  //     .then((res) => {
  //       console.log(res.data);
  //     })
  //     .catch((e) => {
  //       console.error(e);
  //     });
  // }

  // 그래프 가져오기
  useEffect(() => {
    axiosInstance
      .get(`/graphs?spaceId=${tempSpaceId}`)
      .then((result) => {
        console.log(result.data);
        setGraphId(result.data.graphId);
        const parsed = parseGraphItems(
          result.data.items,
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
  }, []);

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
      // 카드 삭제
      await axiosInstance.delete(`/cards/${cardId}`);
      console.log("카드 삭제 완료");

      // vis 네트워크에서 카드 노드 및 엣지 삭제
      const nodeToDelete = cardId;

      // 해당 노드로 들어오는 엣지만 삭제 (부모 → 나)
      const connectedEdges = edges.current.get({
        filter: (edge) =>
          edge.to === nodeToDelete || edge.from === nodeToDelete,
      });

      // 보통 리프 노드는 자식이 없지만, 방어적으로 둘 다 지워줌
      edges.current.remove(connectedEdges.map((edge) => edge.id));
      nodes.current.remove({ id: nodeToDelete });

      // PATCH
      const updatedGraphItems = convertGraphToServerFormat(
        nodes.current.get(),
        edges.current.get(),
        space_id
      );

      const res = await axiosInstance.patch(`/graphs/${graphId}`, {
        graphId,
        spaceId: space_id,
        items: updatedGraphItems,
      });

      const parsed = parseGraphItems(
        res.data.items,
        null,
        [],
        [],
        { current: 1 },
        space_title,
        space_id
      );
      setGraph(parsed);

      // 4. 카드 정보 패널 닫기
      setIsCardSelected(false);
      setSelectedCardInfo(null);
    } catch (e) {
      console.error("카드 삭제 또는 그래프 업데이트 실패:", e);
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
        />

        {/* 하이링크 섹션 */}
        {isCardSelected && selectedCardInfo && (
          <Graph_info_section
            leftWidth={leftWidth}
            card={selectedCardInfo}
            handleDelete={handleDeleteCard}
            handleEdit={handleEditCard}
          />
        )}
      </div>
    </div>
  );
}

export default Graph;
