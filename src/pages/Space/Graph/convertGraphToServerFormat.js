export function convertGraphToServerFormat(nodes, edges, rootNodeId) {
  const nodeMap = {};
  nodes.forEach((node) => {
    nodeMap[node.id] = { ...node, children: [] };
  });

  edges.forEach((edge) => {
    const parent = nodeMap[edge.to];
    const child = nodeMap[edge.from];
    if (parent && child) {
      parent.children.push(child);
    }
  });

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

  const rootNode = nodeMap[rootNodeId];
  return rootNode.children.map(buildItems);
}