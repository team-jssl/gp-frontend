import { DataSet } from "vis-data";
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
  // 루트 노드를 제일 처음에 추가 (딱 한 번만 추가)
  if (nodes.length === 0) {
    nodes.push({
      id: space_id,
      label: space_title,
      group: "space",
    });
    parentId = space_id; // 모든 최상위 노드의 부모로 설정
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
      nodeId = idMap.current++;
      nodes.push({
        id: nodeId,
        label: item.name,
        group: "folder",
        shape: "image",
        image: folderIcon,
      });
    }

    if (parentId !== null) {
      edges.push({ from: nodeId, to: parentId });
    }

    if (item.items && item.items.length > 0) {
      parseGraphItems(item.items, nodeId, nodes, edges, idMap, space_title, space_id);
    }
  });

  return { nodes, edges };
}
