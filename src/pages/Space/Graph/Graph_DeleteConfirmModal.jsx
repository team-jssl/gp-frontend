import React from "react";

const Graph_DeleteConfirmModal = ({
  deleteModalPosition,
  setShowDeleteModal,
  nodeToDelete,
  nodes, 
  edges,
}) => {
  const handleDelete = () => {
    console.log("삭제 시도 - nodeToDelete:", nodeToDelete);
  console.log("nodes.remove 존재:", typeof nodes.remove === "function");

    if (nodeToDelete) {
      nodes.remove({ id: nodeToDelete });
      const connectedEdges = edges.get({
        filter: (edge) =>
          edge.from === nodeToDelete || edge.to === nodeToDelete,
      });

console.log("삭제할 엣지:", connectedEdges);

      edges.remove(connectedEdges);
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