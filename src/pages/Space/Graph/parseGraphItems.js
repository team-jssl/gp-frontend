import { DataSet } from "vis-data";
import folderIcon from "../../../assets/folder.png";

export function parseGraphItems(items, parentId = null, nodes = [], edges = [], idMap = { current: 1 }, space_title = "") {
  items.forEach((item) => {
    let nodeId;

    if (item.type === "card") {
      nodeId = item.cardId;  // card는 id로 cardId 사용
      nodes.push({
        id: nodeId,
        label: item.name,
        group: "card",
      });
    } else {
      nodeId = idMap.current++;  // 그룹은 계속 숫자 증가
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
      parseGraphItems(item.items, nodeId, nodes, edges, idMap);
    }
  });

  return { nodes, edges };
}
