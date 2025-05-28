import folderIcon from "../../../assets/folder.png";

export function parseGraphItems(
  items,
  parentId = null,
  nodes = [],
  edges = [],
  idMap = { current: 1 },
  space_title = "",
  space_id = ""
) {
  // 루트 노드 추가 (처음 호출일 때만)
  if (nodes.length === 0) {
    nodes.push({
      id: space_id,
      label: space_title,
      group: "space",
    });
    parentId = space_id;
  }

  items.forEach((item) => {
    let nodeId;

    if (item.type === "card") {
      nodeId = item.cardId;
      nodes.push({
        id: nodeId,
        label: item.name,
        group: "card",
      });
    } else {
      nodeId = `group-${idMap.current++}`; // 그룹은 idMap으로 고유 ID 생성
      nodes.push({
        id: nodeId,
        label: item.name,
        group: "folder",
        shape: "image",
        image: folderIcon,
      });
    }

    // 항상 현재 노드를 부모로 등록
    edges.push({ from: nodeId, to: parentId });

    // 하위 항목 재귀 파싱
    if (item.items && item.items.length > 0) {
      parseGraphItems(item.items, nodeId, nodes, edges, idMap, space_title, space_id);
    }
  });

  return { nodes, edges };
}
