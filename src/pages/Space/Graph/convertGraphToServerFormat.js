export function convertGraphToServerFormat(nodes, edges, rootNodeId) {
  const nodeMap = {};
  nodes.forEach((node) => {
    nodeMap[node.id] = { ...node, children: [] };
  });

  // 트리 구성: from(child) → to(parent)
  edges.forEach((edge) => {
    const parent = nodeMap[edge.to];
    const child = nodeMap[edge.from];
    if (parent && child) {
      parent.children.push(child);
      child._hasParent = true;
    }
  });

  // 항목 변환 함수
  const buildItems = (node) => {
    const item = {
      type: node.group === "card" ? "card" : "group",
      name: node.label,
    };
    if (node.group === "card") {
      item.cardId = node.id;
    }
    if (node.children.length > 0) {
      item.items = node.children.map(buildItems);
    }
    return item;
  };

  const root = nodeMap[rootNodeId];
  if (!root) throw new Error(`루트 노드 (${rootNodeId})를 찾을 수 없습니다.`);
  
  // 루트의 직접 자식들만 반환
  return root.children.map(buildItems);
}
