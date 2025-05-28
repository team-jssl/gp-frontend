import React from "react";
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
  space_title,
}) => {
  const axiosInstance = useSelector((state) => state.axiosInstance);

  // const handleDelete = () => {
  //   console.log("삭제 시도 - nodeToDelete:", nodeToDelete);
  //   console.log("nodes.remove 존재:", typeof nodes.remove === "function");

  //   if (nodeToDelete) {
  //     nodes.remove({ id: nodeToDelete });
  //     const connectedEdges = edges.get({
  //       filter: (edge) =>
  //         edge.from === nodeToDelete || edge.to === nodeToDelete,
  //     });

  //     console.log("삭제할 엣지:", connectedEdges);

  //     edges.remove(connectedEdges);
  //   }
  //   setShowDeleteModal(false);
  // };

const handleDelete = async () => {
  if (!nodeToDelete) return;

  console.log("=== 삭제 시작 ===");
  console.log("삭제할 노드:", nodeToDelete);

  // 1. 삭제할 노드와 연결된 모든 엣지 조회
  const connectedEdges = edges.get({
    filter: (edge) => edge.from === nodeToDelete || edge.to === nodeToDelete,
  });
  console.log("연결된 엣지들:", connectedEdges);

  // 2. 부모 노드 찾기 (nodeToDelete로 들어오는 엣지)
  const parentEdge = connectedEdges.find((edge) => edge.to === nodeToDelete);
  const parentNodeId = parentEdge?.from;
  console.log("부모 노드 ID:", parentNodeId);

  // 3. 자식 노드 찾기 (nodeToDelete에서 나가는 엣지)
  const childEdges = connectedEdges.filter((edge) => edge.from === nodeToDelete);
  const childNodeIds = childEdges.map((edge) => edge.to);
  console.log("자식 노드 IDs:", childNodeIds);

  // 4. 자식 노드들을 부모 노드에 미리 연결 (부모 노드가 있을 때만)
  if (parentNodeId) {
    childNodeIds.forEach((childId) => {
      if (nodes.get(childId)) {
        // 중복 엣지 방지용 검사도 필요할 수 있음
        const exists = edges.get({
          filter: (e) => e.from === childId && e.to === parentNodeId,
        });
        if (exists.length === 0) {
          edges.add({ from: childId, to: parentNodeId });
          console.log(`자식 노드 ${childId} → 부모 노드 ${parentNodeId} 연결`);
        }
      }
    });
  }

  // 5. 삭제할 노드와 연결된 모든 엣지 삭제
  edges.remove(connectedEdges.map((edge) => edge.id));
  console.log("연결된 엣지 삭제 완료");

  // 6. 노드 삭제
  if (nodes.get(nodeToDelete)) {
    nodes.remove({ id: nodeToDelete });
    console.log("노드 삭제 완료");
  }

  // 7. 서버에 변경사항 PATCH 요청
  const updatedGraphItems = convertGraphToServerFormat(
    nodes.get(),
    edges.get(),
    spaceId
  );

  console.log("서버로 보낼 데이터:", updatedGraphItems);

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

    console.log("파싱된 결과:", parsed);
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
