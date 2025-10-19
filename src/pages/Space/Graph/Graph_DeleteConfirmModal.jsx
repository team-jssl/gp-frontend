import { useSelector } from "react-redux";
import { convertGraphToServerFormat } from "./convertGraphToServerFormat";
import { parseGraphItems } from "./parseGraphItems";

const Graph_DeleteConfirmModal = ({
  deleteModalPosition,
  setShowDeleteModal,
  nodeToDelete,
  nodes,
  edges,
  graphId,
  spaceId,
  setGraph,
  setCards,
  space_title,
}) => {
  const axiosInstance = useSelector((state) => state.axiosInstance);

  const handleDelete = async () => {
    if (!nodeToDelete) return;

    console.log("=== 삭제 시작 ===");
    console.log("삭제할 노드:", nodeToDelete);

    // 1. 삭제할 노드와 연결된 모든 엣지 조회
    const connectedEdges = edges.get({
      filter: (edge) => edge.from === nodeToDelete || edge.to === nodeToDelete,
    });

    // 🔹 수정: 방향을 실제 구조에 맞게 변경
    // 이제 삭제 대상 노드의 자식은 edge.to, 부모는 edge.from
    const parentEdge = connectedEdges.find((edge) => edge.from === nodeToDelete);
    const parentNodeId = parentEdge?.to;

    const childEdges = connectedEdges.filter((edge) => edge.to === nodeToDelete);
    const childNodeIds = childEdges.map((edge) => edge.from);

    // 2. 삭제할 노드 데이터 확인
    const nodeData = nodes.get(nodeToDelete);
    console.log("노드 데이터 확인:", nodeData);

    // 3. 카드 노드일 경우 카드 삭제 API 요청
    if (nodeData?.group === "card" || nodeData?.type === "card") {
      try {
        console.log(`카드 삭제 API 호출 시작 → /cards/${nodeToDelete}`);
        const res = await axiosInstance.delete(`/cards/${nodeToDelete}`);
        console.log("카드 삭제 성공:", res.status);

        setCards((prevCards) =>
          prevCards.filter((card) => card.cardId !== nodeToDelete)
        );
      } catch (e) {
        console.error("카드 삭제 실패:", e);
      }
    } else {
      console.log("카드 타입이 아니라서 DELETE 요청 생략");
    }

    // 4. 하위 노드도 함께 삭제
    for (const childId of childNodeIds) {
      const childNodeData = nodes.get(childId);
      if (!childNodeData) continue;

      // 카드일 경우 API 삭제
      if (childNodeData.group === "card" || childNodeData.type === "card") {
        try {
          console.log(`하위 카드 삭제 API 호출 → /cards/${childId}`);
          await axiosInstance.delete(`/cards/${childId}`);
          setCards((prevCards) =>
            prevCards.filter((card) => card.cardId !== childId)
          );
          console.log("하위 카드 삭제 성공:", childId);
        } catch (e) {
          console.error("하위 카드 삭제 실패:", e);
        }
      }

      // 엣지 삭제
      const childConnectedEdges = edges.get({
        filter: (edge) => edge.from === childId || edge.to === childId,
      });
      edges.remove(childConnectedEdges.map((e) => e.id));

      // 노드 삭제
      nodes.remove({ id: childId });
      console.log("하위 노드 삭제 완료:", childId);
    }

    // 5. 삭제할 노드와 연결된 모든 엣지 삭제
    edges.remove(connectedEdges.map((edge) => edge.id));
    console.log("연결된 엣지 삭제 완료");

    // 6. 삭제할 노드 삭제
    if (nodes.get(nodeToDelete)) {
      nodes.remove({ id: nodeToDelete });
      console.log("노드 삭제 완료:", nodeToDelete);
    }

    // 7. 서버에 그래프 변경사항 PATCH
    const updatedGraphItems = convertGraphToServerFormat(
      nodes.get(),
      edges.get(),
      spaceId
    );

    try {
      const res = await axiosInstance.patch(`/graphs/${graphId}`, {
        graphId,
        spaceId,
        items: updatedGraphItems,
      });
      console.log("서버 응답:", res.data);

      const parsed = parseGraphItems(
        res.data.items,
        null,
        [],
        [],
        { current: 1 },
        space_title,
        spaceId
      );
      setGraph(parsed);
    } catch (err) {
      console.error("그래프 업데이트 중 오류:", err);
    }

    setShowDeleteModal(false);
  };

  return (
    <>
      {/* 오버레이 - 클릭 시 모달 닫힘 */}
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
            className="py-2 px-4 bg-neutral-200 text-black text-center text-[20px] font-normal rounded-bl-md hover:bg-neutral-400 cursor-pointer"
            onClick={() => setShowDeleteModal(false)}
          >
            취소
          </div>
          <div
            className="py-2 px-4 bg-neutral-300 text-red-500 text-center text-[20px] font-normal rounded-br-md hover:bg-neutral-400 cursor-pointer"
            onClick={handleDelete}
          >
            삭제
          </div>
        </div>
      </div>
    </>
  );
};

export default Graph_DeleteConfirmModal;
