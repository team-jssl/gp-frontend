// src/components/graph/graphEventHandlers.js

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

export function handleClickConnectNode(params, network, state, setState, edges) {
  const clickedNodeId = params.nodes[0];

  if (clickedNodeId) {
    if (state.firstSelectedNode === null) {
      setState((prev) => ({ ...prev, firstSelectedNode: clickedNodeId }));
      network.selectNodes([clickedNodeId]);
    } else {
      if (state.firstSelectedNode === clickedNodeId) {
        setState((prev) => ({ ...prev, firstSelectedNode: null }));
        network.unselectAll();
        return;
      }

      const connectedEdges = edges.get({
        filter: (edge) => edge.from === state.firstSelectedNode,
      });

      edges.remove(connectedEdges);
      edges.add({ from: state.firstSelectedNode, to: clickedNodeId });

      setState((prev) => ({ ...prev, firstSelectedNode: null }));
      network.unselectAll();
    }
  }
}
