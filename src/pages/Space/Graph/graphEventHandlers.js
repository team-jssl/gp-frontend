import { convertGraphToServerFormat } from "./convertGraphToServerFormat";
import { parseGraphItems } from "./parseGraphItems";

export function handleClickAddNode(params, network, setStateFns) {
  const { setNewNodeInputPosition, setIsCreatingNode, setNewNodePosition, setNewNodeLabel } = setStateFns;

  const pointer = params.pointer.canvas;
  const domPosition = network.canvasToDOM(pointer);

  setNewNodeInputPosition({
    top: domPosition.y + 130,
    left: domPosition.x + 200,
  });

  setIsCreatingNode(true);
  setNewNodePosition({ x: pointer.x, y: pointer.y });
  setNewNodeLabel("");
}

export function handleClickDeleteNode(params, network, setStateFns) {
  const { setNodeToDelete, setShowDeleteModal, setDeleteModalPosition } = setStateFns;

  const selectedNodeId = params.nodes[0];
  if (selectedNodeId) {
    const nodePosition = network.getPositions([selectedNodeId])[selectedNodeId];
    const canvasPosition = network.canvasToDOM(nodePosition);

    setDeleteModalPosition({
      top: canvasPosition.y + 50,
      left: canvasPosition.x + 125,
    });

    setNodeToDelete(selectedNodeId);
    setShowDeleteModal(true);
  }
}

export function handleClickRenameNode(params, network, setStateFns, nodes) {
  const { setSelectedNodeId, setInputValue, setInputPosition } = setStateFns;

  const selectedNodeId = params.nodes[0];
  if (selectedNodeId) {
    const nodePosition = network.getPositions([selectedNodeId])[selectedNodeId];
    const canvasPosition = network.canvasToDOM(nodePosition);

    setSelectedNodeId(selectedNodeId);
    setInputValue(nodes.current.get(selectedNodeId).label);
    setInputPosition({
      top: canvasPosition.y + 70,
      left: canvasPosition.x - 30,
    });
  }
}

export async function handleClickConnectNode(
  params, 
  network, 
  firstSelectedNodeRef,
  state, 
  setState, 
  edges, 
  nodes, 
  rootNodeId, 
  graphId, 
  spaceId, 
  space_title, 
  setGraph,
  axiosInstance,
) {
  const clickedNodeId = params.nodes[0];
  console.log("clickedNodeId:", clickedNodeId);


  if (!clickedNodeId) {
  console.log("노드 클릭 안됨 (clickedNodeId 없음)");
  return;
}
  const clickedNode = nodes.current.get(clickedNodeId);
  const firstNode = firstSelectedNodeRef.current
    ? nodes.current.get(firstSelectedNodeRef.current)
    : null;

  if (!firstNode) {
    // 첫 번째 노드 선택
    console.log("첫 번째 노드로 설정됨:", clickedNodeId);
    firstSelectedNodeRef.current = clickedNodeId;
    network.selectNodes([clickedNodeId]);
    return;
  }

  // 같은 노드를 두 번 클릭했을 때 초기화
  if (firstSelectedNodeRef.current === clickedNodeId) {
    console.log("같은 노드를 다시 클릭함 → 초기화");
    firstSelectedNodeRef.current = null;
    network.unselectAll();
    return;
  }

// 조건: 첫 번째는 card, 두 번째는 folder 또는 space
if (
  firstNode.group === "card" && 
  (clickedNode.group === "folder" || clickedNode.group === "space")
) {
  console.log("카드 → 폴더/스페이스 연결 시도 중");

  // 1. 기존 연결 제거
  const currentParentEdge = edges.current.get({
    filter: (edge) => edge.from === firstNode.id,
  });
  if (currentParentEdge.length > 0) {
    edges.current.remove(currentParentEdge);
  }

  // 2. 새 연결 추가
  edges.current.add({ from: firstNode.id, to: clickedNode.id });

  // 3. 서버에 PATCH 요청 보내기
  const updatedGraphData = {
    graphId: graphId,
    spaceId: spaceId,
    items: convertGraphToServerFormat(
      nodes.current.get(),
      edges.current.get(),
      rootNodeId
    ),
  };

  try {
    const response = await axiosInstance.patch(
      `/graphs/${graphId}`,
      updatedGraphData
    );
    const parsed = parseGraphItems(
      response.data.items,
      null,
      [],
      [],
      { current: 1 },
      space_title,
      spaceId
    );
    setGraph(parsed);
    console.log("그래프 업데이트 완료");
    
  } catch (error) {
    console.error("Error updating graph:", error);
  }
   setState((prev) => ({ ...prev, firstSelectedNode: null }));
  network.unselectAll();
} else {
  console.log("조건 불충분 - 초기화");
  setState((prev) => ({ ...prev, firstSelectedNode: null }));
  network.unselectAll();
}

}
